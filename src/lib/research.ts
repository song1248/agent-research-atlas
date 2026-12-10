import { getCollection } from 'astro:content';
import { z } from 'astro/zod';
import { parse } from 'yaml';
import topicsRaw from '../../content/topics/topics.yaml?raw';
import referencesRaw from '../../content/references/library.yaml?raw';
import linksRaw from '../../content/relations/links.jsonl?raw';
import pathsRaw from '../../content/paths/curriculum.yaml?raw';

export const types = {
  concept: '개념', principle: '원리', method: '방법', evidence: '근거', synthesis: '종합',
};
export const statuses = {
  seed: '탐색', developing: '작성 중', reviewed: '원저 검토', mature: '정리 완료', revising: '수정 중',
};
export const facets = { subject: '분야', concept: '개념', purpose: '목적' };
export const relations = {
  explains: '상세 설명', requires: '선행 지식', extends: '확장 연구', applies: '적용 사례',
  supports: '뒷받침 근거', contradicts: '상충 근거', compares: '비교', part_of: '상위 포스트',
};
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
const pathSchema = z.object({
  id: slug,
  title: z.string(),
  description: z.string(),
  items: z.array(z.object({ title: z.string(), note: slug.optional() })).min(1),
});

export const topics = z.array(topicSchema).parse(parse(topicsRaw));
export const references = z.array(citationSchema).parse(parse(referencesRaw));
export const curriculum = z.array(pathSchema).parse(parse(pathsRaw));
export const links = linksRaw.split(/\r?\n/).flatMap((line, index) => {
  if (!line.trim()) return [];
  try {
    return [relationSchema.parse(JSON.parse(line))];
  } catch (error) {
    throw new Error(`links.jsonl:${index + 1} — ${error}`);
  }
});
export type Relation = (typeof links)[number];
export type Topic = (typeof topics)[number];

function mapById<T extends { id: string }>(entries: T[], label: string) {
  const map = new Map(entries.map((entry) => [entry.id, entry]));
  if (map.size !== entries.length) throw new Error(`중복된 ${label} ID`);
  return map;
}

export const topicById = mapById(topics, '태그');
export const citationById = mapById(references, '문헌');
mapById(curriculum, '학습 모듈');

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
    for (const id of note.data.sources) {
      if (!citationById.has(id)) throw new Error(`${note.id}: 알 수 없는 문헌 ${id}`);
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
  for (const module of curriculum) {
    for (const entry of module.items) {
      if (entry.note && !byId.has(entry.note)) {
        throw new Error(`${module.id}: 연결할 노트 없음: ${entry.note}`);
      }
    }
  }
  return { notes, byId };
});

export const getResearch = () => noteData;
export const dateISO = (date: Date) => date.toISOString().slice(0, 10);
export const childrenOf = (id: string) => topics.filter((topic) => topic.parents.includes(id));
export function topicFamily(id: string): Set<string> {
  return new Set([id, ...childrenOf(id).flatMap((topic) => [...topicFamily(topic.id)])]);
}
