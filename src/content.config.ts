import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/notes' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    type: z.enum(['concept', 'principle', 'method', 'evidence', 'synthesis']),
    status: z.enum(['seed', 'developing', 'reviewed', 'mature', 'revising']),
    created: z.coerce.date(),
    updated: z.coerce.date(),
    tags: z.object({
      subject: z.array(z.string()).min(1),
      concept: z.array(z.string()).min(1),
      purpose: z.array(z.string()).min(1),
    }),
    sources: z.array(z.string()).default([]),
    sourceLocation: z.string().optional(),
    sourcePage: z.number().int().positive().optional(),
  }).refine(({ created, updated }) => updated >= created, {
    message: '수정일은 작성일 이후여야 합니다.',
    path: ['updated'],
  }),
});

export const collections = { notes };
