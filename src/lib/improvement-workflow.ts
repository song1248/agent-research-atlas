import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { comparisonMark } from './comparison-mark.ts';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const slug = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const internalLocation = text.regex(/^\/(?!\/)[^?#\s]+\/#[^\s]+$/);
const finding = z.strictObject({ label: text, href: text, finding: text });
const option = z.strictObject({ id: slug, name: text, benefit: text, cost: text });
const frame = z.strictObject({
  image: text.regex(/^proposals\/[a-z0-9-]+\.png$/), alt: text, marks: z.array(comparisonMark).min(1),
});
const example = z.strictObject({
  title: text, source: internalLocation.optional(), revision: text.regex(/^[a-f0-9]{40}$/),
  width: z.number().int().positive(), height: z.number().int().positive(),
  before: frame.extend({ option: slug.optional() }), after: z.array(frame.extend({ option: slug })).min(1),
});
const roundSchema = z.strictObject({
  date: z.iso.date(),
  question: text,
  response: text.optional(),
  external: z.array(finding.extend({ href: z.url({ protocol: /^https$/ }) })).default([]),
  internal: z.array(finding.extend({ href: internalLocation })).default([]),
  analysis: text.optional(),
  options: z.array(option).min(1).optional(),
  example: example.optional(),
  proposal: z.strictObject({ prefer: slug, reason: text, test: text }).optional(),
  outcome: z.strictObject({
    date: z.iso.date(), analysis: text, note: slug,
    anchor: text.regex(/^claim-[a-z0-9-]+$/), changedScreen: z.boolean(),
    comparison: slug.optional(), next: text,
  }).optional(),
});
export const caseSchema = z.strictObject({ title: text, rounds: z.array(roundSchema).min(1) });
export const decisionSchema = z.strictObject({
  proposal: text.regex(/^[a-f0-9]{64}$/), date: z.iso.date(), by: text.optional(),
  via: z.enum(['repository', 'conversation']), reason: z.string().trim().optional(),
  action: z.enum(['apply', 'revisit', 'record', 'defer']), option: slug.optional(),
});
export type Decision = z.infer<typeof decisionSchema>;
export type ReviewRound = z.infer<typeof roundSchema>;
export const actionLabels = {
  apply: '선택한 안 승인', revisit: '다시 조사', record: '조사 결과만 정리', defer: '보류',
} as const;

export function proposalKey(id: string, number: number, round: ReviewRound) {
  const { outcome: _outcome, ...reviewed } = round;
  const hash = createHash('sha256').update(JSON.stringify([id, number, reviewed]));
  if (round.example) {
    const { before, after, width, height } = round.example;
    const seen = new Set<string>();
    for (const { image } of [before, ...after]) {
      const bytes = readFileSync(`public/${image}`);
      if (bytes.length < 24 || bytes.toString('hex', 0, 8) !== '89504e470d0a1a0a' ||
          bytes.readUInt32BE(16) !== width || bytes.readUInt32BE(20) !== height) {
        throw new Error(`${image}: 같은 크기의 PNG 두 화면을 준비하세요.`);
      }
      const digest = createHash('sha256').update(bytes).digest('hex');
      if (seen.has(digest)) throw new Error(`${image}: 선택지마다 차이가 보이는 예시가 필요합니다.`);
      seen.add(digest);
      hash.update(digest);
    }
  }
  return hash.digest('hex');
}

export function reviewCase(id: string, input: unknown, decisions: Map<number, Decision>) {
  const data = caseSchema.parse(input);
  const rounds = data.rounds.map((round, i) => {
    const number = i + 1;
    const decision = decisions.get(number);
    const previous = data.rounds[i - 1];
    const priorDecision = decisions.get(i);
    const { external, internal, analysis, options, proposal, outcome } = round;
    const fail = (message: string): never => { throw new Error(`${id} ${number}회차 · ${message}`); };
    if (previous) {
      if (!priorDecision || !(previous.outcome || ['defer', 'revisit'].includes(priorDecision.action))) {
        fail('앞 회차 결정과 후속 처리부터 확인하세요.');
      }
      if (!round.response || round.date < (previous.outcome?.date ?? priorDecision!.date)) {
        fail('앞선 결정의 분석과 다음 회차의 시작일을 확인하세요.');
      }
    }
    if (analysis && (!external.length || !internal.length)) fail('연구에 사용한 외부·내부 조사 근거가 필요합니다.');
    if (options && !analysis) fail('적용안을 찾기 전에 연구 결과를 적으세요.');
    const optionIds = new Set(options?.map(({ id }) => id));
    if (optionIds.size !== (options?.length ?? 0)) fail('적용안 ID가 중복됩니다.');
    if (proposal && (optionIds.size < 2 || !optionIds.has(proposal.prefer))) {
      fail('비교할 두 가지 이상의 안과 그중 추천하는 안을 지정하세요.');
    }
    // Decisions recorded before proposal examples retain their original signed snapshot.
    if (proposal && !round.example && !decision) fail('제안을 공개하기 전에 변경 전과 변경 후 시안 예시를 추가하세요.');
    if (round.example) {
      const { before, after } = round.example;
      const shown = after.map(({ option }) => option);
      if (before.option) shown.push(before.option);
      if (shown.length !== optionIds.size || new Set(shown).size !== shown.length ||
          shown.some((id) => !optionIds.has(id))) fail('각 선택지에 대응하는 예시를 한 번씩 지정하세요.');
    }
    const key = proposalKey(id, number, round);
    if (decision) {
      if (!proposal || key !== decision.proposal) fail('결정이 가리키는 비교안과 현재 회차를 확인하세요.');
      if (decision.date < round.date) fail('결정일이 조사 시작일보다 빠릅니다.');
      if (decision.action === 'apply' ? !optionIds.has(decision.option ?? '') : decision.option !== undefined) {
        fail('승인할 때만 비교표에서 선택한 안을 기록하세요.');
      }
    }
    if (outcome) {
      if (!decision || !['apply', 'record'].includes(decision.action)) fail('결과를 정리하려면 운영자의 승인 또는 기록 결정이 필요합니다.');
      if (outcome.date < decision!.date) fail('결과 기록일이 결정일보다 빠릅니다.');
      if (outcome.changedScreen !== !!outcome.comparison || (outcome.changedScreen && decision!.action !== 'apply')) {
        fail('화면을 바꿨다면 승인 결정과 전후 화면을 함께 기록하세요.');
      }
    }
    const status = outcome ? '결과 기록 완료' :
      decision ? { apply: '승인됨 · 적용과 검증', revisit: '재조사 결정', record: '조사 결과 정리 중', defer: '보류' }[decision.action] :
      proposal ? '사람의 결정 대기' : options ? '비교 제안 작성 중' : analysis ? '적용 방안 탐색 중' : '조사·연구 중';
    return { ...round, number, key, decision, status };
  });
  for (const number of decisions.keys()) {
    if (!rounds[number - 1]) throw new Error(`${id} · 없는 회차의 결정: ${number}`);
  }
  return { id, title: data.title, rounds, current: rounds[rounds.length - 1] };
}
