import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const pair = z.tuple([text, text]);
const httpsUrl = z.url().refine((value) => value.startsWith('https://'));
const sourceLocation = z.object({
  label: text,
  usedFor: text,
  page: z.number().int().positive().optional(),
  pdfTop: z.number().int().nonnegative().optional(),
  excerpt: text.optional(),
  url: httpsUrl.optional(),
  claims: z.array(text.regex(/^claim-[a-z0-9]+(?:-[a-z0-9]+)*$/)).default([]),
  image: z.object({ url: httpsUrl, alt: text, credit: text }).optional(),
}).refine(({ page, pdfTop }) => pdfTop === undefined || page !== undefined, {
  path: ['pdfTop'],
  message: 'PDF 위치에는 페이지 번호가 필요합니다.',
});

const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/notes' }),
  schema: z.object({
    title: text,
    summary: text,
    kind: z.enum(['literature', 'research']),
    type: z.enum(['concept', 'principle', 'method', 'evidence', 'synthesis']),
    status: z.enum(['seed', 'developing', 'reviewed', 'mature', 'revising']),
    created: z.coerce.date(),
    updated: z.coerce.date(),
    order: z.number().int().nonnegative().optional(),
    tags: z.object({
      subject: z.array(text).min(1),
      concept: z.array(text).min(1),
      purpose: z.array(text).min(1),
      parent: z.array(text).default([]),
    }),
    brief: z.object({ columns: pair, rows: z.array(pair).min(2).max(4) }),
    sources: z.array(z.object({ id: text, locations: z.array(sourceLocation).min(1) })).min(1),
  }).refine(({ created, updated }) => updated >= created, {
    message: '수정일은 작성일 이후여야 합니다.',
    path: ['updated'],
  }),
});

export const collections = { notes };
