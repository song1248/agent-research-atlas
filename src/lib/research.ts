import { getHistory } from './note-history';
import { getCollection, type CollectionEntry } from 'astro:content';
import { z } from 'astro/zod';
import { parse } from 'yaml';
import topicsRaw from '../../content/topics/topics.yaml?raw';
import { citationById } from './source-library';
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
const endpointSchema = z.object({
  post: slug,
  anchor: z.string().regex(/^claim-[a-z0-9]+(?:-[a-z0-9]+)*$/),
  quote: z.string().min(1),
  revision: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});
const relationKind = z.enum([
  'explains', 'requires', 'extends', 'applies', 'supports', 'contradicts',
  'compares', 'tradeoff', 'expanded_from', 'part_of',
]);
const relationSchema = z.object({
  source: endpointSchema,
  target: endpointSchema,
  relation: relationKind,
  reason: z.string().min(1),
});
export type NoteRelation = z.infer<typeof relationSchema>;
export const relationLabels = {
  explains: { outgoing: '설명함', incoming: '설명을 보탬' },
  requires: { outgoing: '참고 근거', incoming: '이 문장을 참고함' },
  extends: { outgoing: '확장함', incoming: '이 문장을 확장함' },
  applies: { outgoing: '적용함', incoming: '이 문장을 적용함' },
  supports: { outgoing: '같은 방향 · 뒷받침함', incoming: '같은 방향 · 이 문장을 뒷받침함' },
  contradicts: { outgoing: '대립', incoming: '대립' },
  compares: { outgoing: '비교', incoming: '비교' },
  tradeoff: { outgoing: '설계상 절충', incoming: '설계상 절충' },
  expanded_from: { outgoing: '이전 개선 기록', incoming: '문헌 노트로 확장' },
  part_of: { outgoing: '상위 노트', incoming: '세부 노트' },
} satisfies Record<NoteRelation['relation'], { outgoing: string; incoming: string }>;
const readingPath = z.array(z.object({
  note: slug,
  area: z.string().min(1),
})).parse(parse(readingPathRaw));
const topics = z.array(topicSchema).parse(parse(topicsRaw));
export const links = linksRaw.split(/\r?\n/).flatMap((line, index) => {
  if (!line.trim()) return [];
  try {
    return [relationSchema.parse(JSON.parse(line))];
  } catch (error) {
    throw new Error(`links.jsonl:${index + 1} — ${error}`);
  }
});
export type Topic = (typeof topics)[number];
export const noteKinds = {
  literature: '문헌 노트',
  research: '관점별 연구',
  improvement: '개선 기록',
} satisfies Record<CollectionEntry<'notes'>['data']['kind'], string>;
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

export function isPdfLocation(url: URL) {
  return url.pathname.toLowerCase().endsWith('.pdf') || url.pathname.startsWith('/pdf/');
}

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
  const lastEdit = new Map<string, string>();
  const seoulDay = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul', dateStyle: 'short' });
  for (const { date, changes } of getHistory()) {
    for (const { id, status } of changes) {
      if (id && status !== 'D' && !lastEdit.has(id)) lastEdit.set(id, seoulDay.format(new Date(date)));
    }
  }
  const allNotes = entries.map((note) => {
    const day = lastEdit.get(note.id);
    return day && day > dateISO(note.data.updated)
      ? { ...note, data: { ...note.data, updated: new Date(day) } }
      : note;
  }).sort((a, b) =>
    b.data.updated.valueOf() - a.data.updated.valueOf() || a.id.localeCompare(b.id),
  );
  const notes = allNotes.filter(({ data }) => !data.mergedInto);
  const byId = mapById(allNotes, '노트');
  for (const note of allNotes) {
    slug.parse(note.id);
    if (note.data.mergedInto) {
      const destination = byId.get(note.data.mergedInto.note);
      if (!destination || destination.data.mergedInto) {
        throw new Error(`${note.id}: 통합 대상은 현재 노트여야 합니다.`);
      }
    }
    for (const { id: facet } of topicFacets) {
      for (const id of note.data.tags[facet]) {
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
        if (location.page && !isPdfLocation(target)) {
          throw new Error(`${note.id}: ${id}의 쪽 번호는 PDF 주소와 함께 사용하세요.`);
        }
      }
    }
  }
  const parentsById = new Map(allNotes.map(({ id }) => [id, [] as string[]]));
  const childrenById = new Map(allNotes.map(({ id }) => [id, [] as string[]]));
  const titles = new Map<string, string[]>();
  for (const { id, data } of notes) {
    const title = data.title.normalize('NFC');
    titles.set(title, [...(titles.get(title) ?? []), id]);
  }
  for (const { id, data } of notes) {
    const parents = data.tags.parent.map((value) => {
      const parent = byId.get(value);
      if (parent && !parent.data.mergedInto) return value;
      const matches = titles.get(value.normalize('NFC')) ?? [];
      if (matches.length !== 1) {
        throw new Error(`${id}: 상위 노트 태그 “${value}”의 제목이나 고유 ID를 확인하세요.`);
      }
      return matches[0];
    });
    parentsById.set(id, [...new Set(parents)]);
    for (const parent of parentsById.get(id)!) childrenById.get(parent)!.push(id);
  }
  const checked = new Set<string>();
  function checkParents(id: string, path: string[]) {
    if (path.includes(id)) throw new Error(`상위 노트 태그 순환: ${[...path, id].join(' → ')}`);
    if (checked.has(id)) return;
    for (const parent of parentsById.get(id)!) checkParents(parent, [...path, id]);
    checked.add(id);
  }
  for (const { id } of notes) checkParents(id, []);
  for (const children of childrenById.values()) {
    children.sort((a, b) =>
      (byId.get(a)!.data.order ?? Number.MAX_SAFE_INTEGER) -
      (byId.get(b)!.data.order ?? Number.MAX_SAFE_INTEGER),
    );
  }

  const familyAnchors = new Map<string, { child: string; parent: string }>();
  const edgeKeys = new Set<string>();
  for (const { source, target, relation } of links) {
    for (const endpoint of [source, target]) {
      const note = byId.get(endpoint.post);
      if (!note || note.data.mergedInto) throw new Error(`현재 연결 대상 노트 없음: ${endpoint.post}`);
      if (endpoint.revision < dateISO(note.data.created) || endpoint.revision > dateISO(note.data.updated)) {
        throw new Error(`연결 검토일 확인: ${endpoint.post}#${endpoint.anchor}`);
      }
    }
    if (relation === 'expanded_from' &&
        (byId.get(source.post)?.data.kind !== 'literature' || byId.get(target.post)?.data.kind !== 'improvement')) {
      throw new Error('문헌 노트 확장 연결은 문헌 노트에서 개선 기록으로 지정하세요.');
    }
    const from = `${source.post}#${source.anchor}`;
    const to = `${target.post}#${target.anchor}`;
    const key = `${from} ${relation} ${to}`;
    if (edgeKeys.has(key) || from === to) throw new Error(`연결 중복 또는 자기 연결: ${key}`);
    edgeKeys.add(key);
    if (relation === 'part_of' && parentsById.get(source.post)?.includes(target.post)) {
      const familyKey = `${source.post}:${target.post}`;
      if (!familyAnchors.has(familyKey)) {
        familyAnchors.set(familyKey, { child: source.anchor, parent: target.anchor });
      }
    }
  }
  const orderedReadings = new Map<string, string>();
  for (const { note, area } of readingPath) {
    const entry = byId.get(note);
    if (entry?.data.kind !== 'literature' || entry.data.mergedInto) throw new Error(`학습 문헌 노트 확인: ${note}`);
    if (orderedReadings.has(note)) throw new Error(`학습 문헌 중복: ${note}`);
    orderedReadings.set(note, area);
  }
  return { notes, allNotes, byId, orderedReadings, parentsById, childrenById, familyAnchors };
});

export const getResearch = () => noteData;
const dateISO = (date: Date) => date.toISOString().slice(0, 10);
