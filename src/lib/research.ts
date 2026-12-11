import { getCollection, type CollectionEntry } from 'astro:content';
import { z } from 'astro/zod';
import { parse } from 'yaml';
import topicsRaw from '../../content/topics/topics.yaml?raw';
import referencesRaw from '../../content/references/library.yaml?raw';
import linksRaw from '../../content/relations/links.jsonl?raw';
import readingPathRaw from '../../content/reading-path.yaml?raw';

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const topicSchema = z.object({
  id: slug,
  title: z.string(),
  facet: z.enum(['subject', 'concept', 'purpose']),
  description: z.string(),
  parents: z.array(slug).default([]),
});
const citationSchema = z.object({
  id: slug,
  title: z.string(),
  authors: z.string(),
  venue: z.string(),
  year: z.number().int(),
  url: z.url().refine((value) => value.startsWith('https://')),
  doi: z.string().optional(),
});
const endpointSchema = z.object({
  post: slug,
  anchor: z.string().regex(/^claim-[a-z0-9]+(?:-[a-z0-9]+)*$/),
  quote: z.string().min(1),
  revision: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
const relationSchema = z.object({
  source: endpointSchema,
  target: endpointSchema,
  relation: z.enum(['explains', 'requires', 'extends', 'applies', 'supports', 'contradicts', 'compares', 'part_of']),
  reason: z.string().min(1),
});
const readingPath = z.array(z.object({
  note: slug,
  area: z.string().min(1),
})).parse(parse(readingPathRaw));
const topics = z.array(topicSchema).parse(parse(topicsRaw));
const references = z.array(citationSchema).parse(parse(referencesRaw));
export const links = linksRaw.split(/\r?\n/).flatMap((line, index) => {
  if (!line.trim()) return [];
  try {
    return [relationSchema.parse(JSON.parse(line))];
  } catch (error) {
    throw new Error(`links.jsonl:${index + 1} — ${error}`);
  }
});
export type Topic = (typeof topics)[number];
export const topicFacets = [
  { id: 'concept', title: '연구 주제' },
  { id: 'subject', title: '분야' },
  { id: 'purpose', title: '목적' },
] as const;

function mapById<T extends { id: string }>(entries: T[], label: string) {
  const map = new Map(entries.map((entry) => [entry.id, entry]));
  if (map.size !== entries.length) throw new Error(`중복된 ${label} ID`);
  return map;
}

export const topicById = mapById(topics, '태그');
export const citationById = mapById(references, '문헌');

function checkTopicParents(topic: Topic, ancestors = new Set<string>()) {
  if (ancestors.has(topic.id)) throw new Error(`태그 계층 순환: ${topic.id}`);
  const path = new Set([...ancestors, topic.id]);
  for (const id of topic.parents) {
    const parent = topicById.get(id);
    if (!parent || parent.facet !== topic.facet) {
      throw new Error(`상위 태그 확인: ${topic.id} → ${id}`);
    }
    checkTopicParents(parent, path);
  }
}
topics.forEach((topic) => checkTopicParents(topic));

export const topicChildren = (id: string) => topics.filter(({ parents }) => parents.includes(id));
export const topicRoots = (facet: Topic['facet']) =>
  topics.filter((topic) => topic.facet === facet && !topic.parents.length);

export function topicPaths(topic: Topic): Topic[][] {
  return topic.parents.length
    ? topic.parents.flatMap((id) => topicPaths(topicById.get(id)!).map((path) => [...path, topic]))
    : [[topic]];
}

export function topicNotes(topic: Topic, notes: CollectionEntry<'notes'>[]) {
  const descendants = new Set<string>();
  function visit(id: string) {
    if (descendants.has(id)) return;
    descendants.add(id);
    topicChildren(id).forEach((child) => visit(child.id));
  }
  visit(topic.id);
  return notes.filter(({ data }) => data.tags[topic.facet].some((id) => descendants.has(id)));
}

const noteData = getCollection('notes').then((entries) => {
  const notes = entries.sort((a, b) =>
    b.data.updated.valueOf() - a.data.updated.valueOf() || a.id.localeCompare(b.id),
  );
  const byId = mapById(notes, '노트');
  for (const note of notes) {
    slug.parse(note.id);
    for (const [facet, ids] of Object.entries(note.data.tags)) {
      for (const id of ids) {
        if (topicById.get(id)?.facet !== facet) {
          throw new Error(`${note.id}: ${facet} 태그 ${id}를 확인하세요.`);
        }
      }
    }
    const sourceIds = new Set<string>();
    for (const { id, locations } of note.data.sources) {
      const source = citationById.get(id);
      if (!source) throw new Error(`${note.id}: 알 수 없는 문헌 ${id}`);
      if (sourceIds.has(id)) throw new Error(`${note.id}: 문헌 중복 ${id}`);
      sourceIds.add(id);
      for (const location of locations) {
        const target = new URL(location.url ?? source.url);
        if (location.page && !target.pathname.toLowerCase().includes('.pdf') &&
            !target.pathname.startsWith('/pdf/')) {
          throw new Error(`${note.id}: ${id}의 쪽 번호는 PDF 주소와 함께 사용하세요.`);
        }
      }
    }
  }
  const edgeKeys = new Set<string>();
  for (const { source, target, relation } of links) {
    for (const endpoint of [source, target]) {
      const note = byId.get(endpoint.post);
      if (!note) throw new Error(`연결 대상 노트 없음: ${endpoint.post}`);
      if (endpoint.revision < dateISO(note.data.created) || endpoint.revision > dateISO(note.data.updated)) {
        throw new Error(`연결 검토일 확인: ${endpoint.post}#${endpoint.anchor}`);
      }
    }
    const from = `${source.post}#${source.anchor}`;
    const to = `${target.post}#${target.anchor}`;
    const key = `${from} ${relation} ${to}`;
    if (edgeKeys.has(key) || from === to) throw new Error(`연결 중복 또는 자기 연결: ${key}`);
    edgeKeys.add(key);
  }
  const orderedReadings = new Map<string, string>();
  for (const { note, area } of readingPath) {
    if (!byId.get(note)?.data.sources.length) throw new Error(`학습 문헌 노트 확인: ${note}`);
    if (orderedReadings.has(note)) throw new Error(`학습 문헌 중복: ${note}`);
    orderedReadings.set(note, area);
  }
  return { notes, byId, orderedReadings };
});

export const getResearch = () => noteData;
const dateISO = (date: Date) => date.toISOString().slice(0, 10);
