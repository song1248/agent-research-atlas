import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { parse } from 'yaml';
import { z } from 'astro/zod';
import { decisionSchema, reviewCase } from '../src/lib/improvement-workflow.ts';

const request = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  round: z.number().int().positive(),
  proposal: z.string(),
  action: z.string(),
  option: z.string().optional(),
  reason: z.string().max(600).optional(),
});

function record() {
  const input = request.safeParse(JSON.parse(process.env.ATLAS_DECISION));
  if (!input.success) throw new Error('결정 요청의 형식이 올바르지 않습니다.');
  const { id, round, reason, ...fields } = input.data;
  const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' }).format(new Date());
  const candidate = decisionSchema.safeParse({ ...fields, date, via: 'repository', reason: reason?.trim() || undefined });
  if (!candidate.success) throw new Error('선택 또는 회차 식별값을 확인하세요.');
  const path = 'content/improvement-decisions';
  const file = `${id}-r${round}.json`;
  const decisions = new Map();
  for (const name of readdirSync(path)) {
    const match = new RegExp(`^${id}-r([1-9]\\d*)\\.json$`).exec(name);
    if (match) decisions.set(Number(match[1]), decisionSchema.parse(JSON.parse(readFileSync(`${path}/${name}`, 'utf8'))));
  }
  const data = parse(readFileSync(`content/improvements/${id}.yaml`, 'utf8'));
  const { current } = reviewCase(id, data, decisions);
  const incoming = candidate.data;
  const former = decisions.get(round);
  if (former) {
    if (['proposal', 'action', 'option', 'reason'].every(field => former[field] === incoming[field])) return;
    throw new Error('이미 다른 결정이 기록되어 있습니다. 안건 페이지를 새로고침하세요.');
  }
  if (current.number !== round || !current.proposal || current.key !== incoming.proposal) {
    throw new Error('비교 대상이 바뀌었습니다. 최신 안건에서 다시 선택하세요.');
  }
  decisions.set(round, incoming);
  reviewCase(id, data, decisions);
  writeFileSync(`${path}/${file}`, JSON.stringify(incoming, null, 2) + '\n', { flag: 'wx' });
}

try {
  record();
} catch (error) {
  // The workflow log is public. Report only fixed messages.
  const allowed = /^(?:결정 요청의 형식|선택 또는 회차|이미 다른 결정|비교 대상이 바뀌었습니다)/;
  console.error(allowed.test(error.message) ? error.message : '요청을 기록할 수 없습니다. 안건의 회차와 선택을 확인하세요.');
  process.exitCode = 1;
}
