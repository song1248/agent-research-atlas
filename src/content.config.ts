import { defineCollection } from 'astro:content';
import { comparisonMark } from './lib/comparison-mark';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const pair = z.tuple([text, text]);
const httpsUrl = z.url().refine((value) => value.startsWith('https://'));
const comparisonFrame = z.object({
  image: text.regex(/^comparisons\/[a-z0-9-]+\.png$/),
  alt: text,
  marks: z.array(comparisonMark).min(1),
  revision: text.regex(/^[0-9a-f]{40}$/),
});
const comparison = z.object({
  id: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: text,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  before: comparisonFrame,
  after: comparisonFrame,
}).refine(({ before, after }) => before.revision !== after.revision && before.image !== after.image, {
  message: '전후 비교에는 서로 다른 버전의 화면 두 장이 필요합니다.',
});
const sourceLocation = z.object({
  anchor: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/).optional(),
  label: text,
  usedFor: text,
  page: z.number().int().positive().optional(),
  pdfTop: z.number().int().nonnegative().optional(),
  fitPage: z.boolean().optional(),
  excerpt: text.optional(),
  url: httpsUrl.optional(),
  claims: z.array(text.regex(/^claim-[a-z0-9]+(?:-[a-z0-9]+)*$/)).default([]),
  image: z.object({ url: httpsUrl, alt: text, credit: text }).optional(),
}).refine(({ page, pdfTop }) => pdfTop === undefined || page !== undefined, {
  path: ['pdfTop'],
  message: 'PDF 위치에는 페이지 번호가 필요합니다.',
}).refine(({ page, pdfTop, fitPage }) => !fitPage || (page !== undefined && pdfTop === undefined), {
  path: ['fitPage'],
  message: '한 페이지 보기는 페이지 번호만 지정할 때 사용할 수 있습니다.',
});

const caseImage = z.strictObject({ image: text.regex(/^cases\/[a-z0-9-]+\.png$/), alt: text });
const caseValue = z.union([text, caseImage, z.null()]);
const caseFields = z.array(z.union([
  z.tuple([text, caseValue, caseValue]),
  z.strictObject({
    label: text,
    values: z.tuple([z.number().nonnegative(), z.number().nonnegative()]),
    unit: text,
    max: z.number().positive(),
  }).refine(({ values, max }) => values.every(value => value <= max), {
    message: '비교 막대의 공통 눈금에 두 값이 모두 들어가야 합니다.',
  }),
])).min(2);

const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/notes' }),
  schema: z.object({
    title: text,
    summary: text,
    kind: z.enum(['literature', 'research', 'improvement', 'investigation'])
      .transform((kind) => kind === 'investigation' ? 'improvement' : kind),
    type: z.enum(['concept', 'principle', 'method', 'evidence', 'synthesis']),
    status: z.enum(['seed', 'developing', 'reviewed', 'mature', 'revising']),
    created: z.coerce.date(),
    updated: z.coerce.date(),
    order: z.number().int().nonnegative().optional(),
    mergedInto: z.object({
      note: text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      anchor: text.regex(/^claim-[a-z0-9]+(?:-[a-z0-9]+)*$/),
    }).optional(),
    tags: z.object({
      subject: z.array(text).min(1),
      concept: z.array(text).min(1),
      purpose: z.array(text).min(1),
      parent: z.array(text).default([]),
    }),
    brief: z.object({ columns: pair, rows: z.array(pair).min(2).max(4) }),
    examples: z.record(text.regex(/^claim-[a-z0-9-]+$/), z.union([
      z.strictObject({ kind: z.enum(['실험 결과', '원문 사례', '모형 비교', '설명용 예시', '설계 예시', '적용 기록']),
        title: text, situation: text, conditions: pair, fields: caseFields, refs: z.array(text).min(1) }),
      z.strictObject({ comparison: text, refs: z.array(text).min(1) }),
    ])),
    comparisons: z.array(comparison).default([]),
    sources: z.array(z.object({ id: text, primary: z.boolean().optional(), locations: z.array(sourceLocation).min(1) })).min(1),
  }).refine(({ created, updated }) => updated >= created, {
    message: '수정일은 작성일 이후여야 합니다.',
    path: ['updated'],
  }),
});

export const collections = { notes };
