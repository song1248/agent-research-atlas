import { z } from 'astro/zod';
import { parse } from 'yaml';
import libraryRaw from '../../content/references/library.yaml?raw';
import citationsRaw from '../../content/references/citations.json?raw';
import { url } from './paths';

const formatSchema = z.enum([
  'conference-paper', 'journal-article', 'preprint', 'book', 'blog', 'news', 'web',
  'github', 'code', 'video', 'report', 'dataset', 'other',
]);
const sourceSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string().min(1),
  authors: z.string().optional(),
  venue: z.string().optional(),
  year: z.number().int().optional(),
  url: z.url().refine((value) => value.startsWith('https://')),
  doi: z.string().regex(/^10\.\d{4,9}\/\S+$/).optional(),
  preview: z.boolean().default(false),
  format: formatSchema,
  forum: z.string().min(1).optional(),
  platform: z.string().min(1).optional(),
  extent: z.object({
    unit: z.enum(['pages', 'words', 'minutes']),
    value: z.number().positive(),
    basis: z.string().optional(),
  }).refine(({ unit, value }) => unit === 'minutes' || Number.isSafeInteger(value), {
    message: '쪽수와 단어 수는 정수로 입력하세요.',
  }).optional(),
});
const snapshot = z.record(z.string(), z.object({
  count: z.number().int().nonnegative(),
  checkedAt: z.iso.datetime(),
})).parse(JSON.parse(citationsRaw));

export type Source = z.infer<typeof sourceSchema>;
export const sources = z.array(sourceSchema).parse(parse(libraryRaw));
export const citationById = new Map(sources.map((source) => [source.id, source]));
if (citationById.size !== sources.length) throw new Error('중복된 문헌 ID');

export const formatTree = [
  { key: 'paper', label: '논문', formats: { 'conference-paper': '학회 논문', 'journal-article': '학술지 논문', preprint: '사전 공개 논문' } },
  { key: 'web-document', label: '웹 문서', formats: { blog: '블로그', news: '뉴스', web: '웹페이지' } },
  { key: 'repository', label: '코드', formats: { github: 'GitHub', code: '기타 코드 저장소' } },
  { key: 'other-media', label: '기타 자료', formats: { book: '책', video: '동영상', report: '보고서', dataset: '데이터셋', other: '기타' } },
] satisfies { key: string; label: string; formats: Partial<Record<Source['format'], string>> }[];
const formatGroups = new Map(formatTree.flatMap(({ key, formats }) => Object.keys(formats).map((format) => [format, key])));
export const sourceFormatGroup = (source: Source) => formatGroups.get(source.format)!;
const formatLabels = new Map(formatTree.flatMap(({ formats }) => Object.entries(formats)));
const unitLabels = { pages: '쪽', words: '단어', minutes: '분' };
const numberFormat = new Intl.NumberFormat('ko-KR');
const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul', dateStyle: 'short' });
export const sourceFacets = [
  { id: 'format', label: '자료 형태' },
  { id: 'forum', label: '학회·학술지' },
  { id: 'platform', label: '게시 위치' },
  { id: 'extent', label: '분량' },
  { id: 'cited', label: '인용수' },
] as const;
export type SourceFacet = (typeof sourceFacets)[number]['id'];

const extentRanges = {
  pages: [[8, '1–8쪽'], [16, '9–16쪽'], [32, '17–32쪽'], [Infinity, '33쪽 이상']],
  words: [[500, '500단어 이하'], [2000, '501–2,000단어'], [Infinity, '2,001단어 이상']],
  minutes: [[15, '15분 이하'], [60, '15분 초과–60분'], [Infinity, '60분 초과']],
} as const;
const citationRanges = [[0, '0회'], [99, '1–99회'], [999, '100–999회'], [Infinity, '1,000회 이상']] as const;

export function sourceTags(source: Source) {
  const { extent, doi } = source;
  const cited = doi ? snapshot[doi.toLowerCase()] : undefined;
  const extentTag = extent ? extentRanges[extent.unit].find(([limit]) => extent.value <= limit)![1] : '분량 미확인';
  const citationTag = cited ? citationRanges.find(([limit]) => cited.count <= limit)![1] : '인용수 미확인';
  const forum = source.forum ?? (['conference-paper', 'journal-article'].includes(source.format) ? '발표처 미확인' : '해당 없음');
  return {
    format: { key: source.format, label: formatLabels.get(source.format)! },
    forum: { key: forum, label: forum },
    platform: { key: source.platform ?? new URL(source.url).hostname, label: source.platform ?? new URL(source.url).hostname },
    extent: { key: extentTag, label: extent ? numberFormat.format(extent.value) + unitLabels[extent.unit] : extentTag },
    cited: { key: citationTag, label: cited ? numberFormat.format(cited.count) + '회' : citationTag },
  };
}

export function citationInfo(source: Source) {
  const entry = source.doi ? snapshot[source.doi.toLowerCase()] : undefined;
  return entry ? { ...entry, date: dateFormat.format(new Date(entry.checkedAt)) } : undefined;
}

export function sourceOptions(facet: Exclude<SourceFacet, 'format'>) {
  const seen = new Set(sources.map((source) => sourceTags(source)[facet].key));
  const ordered = facet === 'extent'
    ? [...Object.values(extentRanges).flatMap((groups) => groups.map(([, label]) => label)), '분량 미확인']
    : facet === 'cited'
      ? [...citationRanges.map(([, label]) => label), '인용수 미확인']
      : [...seen].sort((a, b) => a.localeCompare(b, 'ko'));
  return ordered.filter((key) => seen.has(key)).map((key) => ({ key, label: key }));
}

export const sourceUrl = (id?: string) => url('sources/') + (id ? '#source-' + id : '');
export const sourceTagUrl = (facet: SourceFacet, key: string) =>
  sourceUrl() + '?' + new URLSearchParams({ [facet]: key });
