import { z } from 'astro/zod';

const percentage = z.number().min(0).max(100);
export const comparisonMark = z.object({
  label: z.string().trim().min(1),
  box: z.tuple([percentage, percentage, percentage.gt(0), percentage.gt(0)]),
}).refine(({ box: [left, top, width, height] }) => left + width <= 100 && top + height <= 100, {
  path: ['box'],
  message: '표시는 사진의 범위 안에 있어야 합니다.',
});
