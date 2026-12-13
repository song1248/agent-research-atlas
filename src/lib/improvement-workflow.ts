import { createHash } from 'node:crypto';
import { z } from 'astro/zod';

const text = z.string().trim().min(1);
const slug = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const finding = z.strictObject({ label: text, href: text, finding: text });
const option = z.strictObject({ id: slug, name: text, benefit: text, cost: text });
const roundSchema = z.strictObject({
  date: z.iso.date(),
  question: text,
  response: text.optional(),
  external: z.array(finding.extend({ href: z.url({ protocol: /^https$/ }) })).default([]),
  internal: z.array(finding.extend({ href: text.regex(/^\/(?!\/)[^?#\s]+\/#[^\s]+$/) })).default([]),
  analysis: text.optional(),
  options: z.array(option).min(1).optional(),
  proposal: z.strictObject({ prefer: slug, reason: text, test: text }).optional(),
  outcome: z.strictObject({
    date: z.iso.date(), analysis: text, note: slug,
    anchor: text.regex(/^claim-[a-z0-9-]+$/), changedScreen: z.boolean(),
    comparison: slug.optional(), next: text,
  }).optional(),
});
export const caseSchema = z.strictObject({ title: text, rounds: z.array(roundSchema).min(1) });
export const decisionSchema = z.strictObject({
  proposal: text.regex(/^[a-f0-9]{64}$/), date: z.iso.date(), by: text,
  via: z.enum(['repository', 'conversation']), reason: text,
  action: z.enum(['apply', 'revisit', 'record', 'defer']), option: slug.optional(),
});
export type Decision = z.infer<typeof decisionSchema>;
export type ReviewRound = z.infer<typeof roundSchema>;
export const actionLabels = {
  apply: '선택한 안 승인', revisit: '다시 조사', record: '조사 결과만 정리', defer: '보류',
} as const;

export function proposalKey(id: string, number: number, round: ReviewRound) {
  const { outcome: _outcome, ...reviewed } = round;
  return createHash('sha256').update(JSON.stringify([id, number, reviewed])).digest('hex');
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
    const status = outcome ? '조사·적용 노트 정리 완료' :
      decision ? { apply: '승인됨 · 적용과 검증', revisit: '재조사 결정', record: '조사 결과 정리 중', defer: '보류' }[decision.action] :
      proposal ? '사람의 결정 대기' : options ? '비교 제안 작성 중' : analysis ? '적용 방안 탐색 중' : '조사·연구 중';
    return { ...round, number, key, decision, status };
  });
  for (const number of decisions.keys()) {
    if (!rounds[number - 1]) throw new Error(`${id} · 없는 회차의 결정: ${number}`);
  }
  return { id, title: data.title, rounds, current: rounds[rounds.length - 1] };
}
