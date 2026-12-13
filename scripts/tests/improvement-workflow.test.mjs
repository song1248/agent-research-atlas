import assert from 'node:assert/strict';
import { test } from 'node:test';
import { decisionSchema, reviewCase } from '../../src/lib/improvement-workflow.ts';

const id = 'reader-task';
const source = { label: '근거', finding: '원문에서 확인한 점' };
const first = {
  date: '2026-12-13', question: '어떻게 비교할까?',
  external: [{ ...source, href: 'https://example.org/paper#section' }],
  internal: [{ ...source, href: '/notes/test/#claim-test' }],
  analysis: '두 근거의 적용 범위', options: ['current', 'candidate'].map((id) => ({
    id, name: id, benefit: '읽기 편함', cost: '확인할 조건',
  })),
  example: {
    title: '문단 비교', revision: 'a'.repeat(40), width: 1320, height: 332,
    before: { option: 'current', image: 'proposals/figure-label-current.png', alt: '현재', marks: [{ label: '그림', box: [5, 5, 20, 10] }] },
    after: [{ option: 'candidate', image: 'proposals/figure-label-printed-page.png', alt: '시안', marks: [{ label: '쪽수', box: [5, 5, 20, 10] }] }],
  },
  proposal: { prefer: 'candidate', reason: '비교 가능한 한 가지 변경', test: '과업 성공 확인' },
};
const input = { title: '테스트 안건', rounds: [first] };
const pending = reviewCase(id, input, new Map()).current;
const decision = { date: first.date, by: '테스트', via: 'repository', proposal: pending.key, reason: '검증용 선택' };
const outcome = { date: first.date, analysis: '관찰한 결과', next: '다음 질문', note: 'trial', anchor: 'claim-result', changedScreen: false };
function run(action, fields = {}, result, next) {
  const data = structuredClone(input);
  data.rounds[0].outcome = result;
  if (next) data.rounds.push({ date: first.date, question: '새 질문', response: '운영자 의견을 반영함' });
  return reviewCase(id, data, action ? new Map([[1, { ...decision, action, ...fields }]]) : new Map());
}

test('결정이 없으면 적용 기록과 다음 회차를 열 수 없다', () => {
  assert.equal(pending.status, '사람의 결정 대기');
  assert.throws(() => run(null, {}, outcome));
  assert.throws(() => run(null, {}, undefined, true));
  assert.throws(() => run('apply', { option: '없음' }));
  assert.throws(() => run('apply', { option: first.options[0].id, proposal: '0'.repeat(64) }));
});

test('운영자는 추천안과 다른 안을 선택할 수 있고 화면 변경에 전후 근거가 필요하다', () => {
  const fields = { option: first.options.find(({ id }) => id !== first.proposal.prefer).id };
  assert.equal(run('apply', fields).current.status, '승인됨 · 적용과 검증');
  assert.throws(() => run('apply', fields, { ...outcome, changedScreen: true }));
  assert.equal(run('apply', fields, { ...outcome, changedScreen: true, comparison: 'change' }).current.outcome.comparison, 'change');
  assert.equal(run('apply', fields, outcome, true).current.number, 2);
});

test('재조사와 보류는 이전 기록을 유지하고 조사 결과만 정리할 수도 있다', () => {
  for (const action of ['revisit', 'defer']) {
    assert.equal(run(action, {}, undefined, true).rounds[0].decision.action, action);
    assert.throws(() => run(action, {}, outcome));
  }
  assert.equal(run('record', {}, outcome).current.status, '결과 기록 완료');
  assert.throws(() => run('record', {}, { ...outcome, changedScreen: true, comparison: 'change' }));
});

test('초기 조사 단독 등록, 조사 근거, 비교 후보 수와 회차 번호를 검사한다', () => {
  const start = { date: first.date, question: '조사할 질문' };
  const review = (round, records = new Map()) => reviewCase(id, { title: '제목', rounds: [round] }, records);
  assert.equal(review(start).current.status, '조사·연구 중');
  assert.throws(() => review({ ...start, analysis: '미완성' }));
  assert.throws(() => review({ ...first, options: [first.options[0]] }));
  assert.throws(() => review(first, new Map([[2, decision]])));
});

test('조사 단계에서 예시를 준비하고 결정 요청 때 모든 선택지를 확인한다', () => {
  const review = (round) => reviewCase(id, { ...input, rounds: [round] }, new Map());
  assert.doesNotThrow(() => review({ ...first, proposal: undefined, example: undefined }));
  assert.throws(() => review({ ...first, example: undefined }), /변경 전/);
  const example = structuredClone(first.example);
  example.after[0].option = 'current';
  assert.throws(() => review({ ...first, example }), /선택지/);
  assert.throws(() => review({ ...first, example: { ...first.example, width: 1 } }), /크기/);
  const duplicate = structuredClone(first.example);
  duplicate.after[0].image = duplicate.before.image;
  assert.throws(() => review({ ...first, example: duplicate }), /차이/);
  const edited = structuredClone(first);
  edited.example.after[0].marks[0].label = '새 설명';
  assert.notEqual(review(edited).current.key, pending.key);
});

test('예시 기능 도입 전에 결정된 회차는 원래 결정과 내용을 보존한다', () => {
  const round = { ...first };
  delete round.example;
  // The previous reviewCase implementation signed this normalized fixture.
  const signature = 'e9f846b2921d21cd0d4446ae115cf8e8b248cacf6d5c87f3a39c58c761f770a9';
  const records = new Map([[1, { ...decision, action: 'revisit', proposal: signature }]]);
  assert.equal(reviewCase(id, { ...input, rounds: [round] }, records).current.status, '재조사 결정');
});

test('의견과 이름 없이 결정하고 예전 결정의 입력값도 보존한다', () => {
  for (const action of ['apply', 'revisit', 'defer', 'record']) {
    const minimal = { action, date: first.date, via: 'repository', proposal: pending.key };
    if (action === 'apply') minimal.option = 'current';
    const saved = decisionSchema.parse(minimal);
    assert.deepEqual(reviewCase(id, input, new Map([[1, saved]])).current.decision, minimal);
    assert.equal(decisionSchema.parse({ ...minimal, reason: '추가 질문' }).reason, '추가 질문');
    assert.equal(decisionSchema.parse({ ...minimal, by: '이전 운영자' }).by, '이전 운영자');
  }
});

test('웹에서 받은 결정은 최신 시안에만 기록하고 다시 제출해도 덮어쓰지 않는다', async () => {
  const { mkdtemp, mkdir, readFile, rm, symlink, writeFile } = await import('node:fs/promises');
  const { tmpdir } = await import('node:os');
  const { join, resolve } = await import('node:path');
  const { spawnSync } = await import('node:child_process');
  const directory = await mkdtemp(join(tmpdir(), 'atlas-decision-'));
  try {
    const stored = join(directory, 'content/improvement-decisions');
    const cases = join(directory, 'content/improvements');
    await mkdir(stored, { recursive: true });
    await mkdir(cases, { recursive: true });
    await symlink(resolve('public'), join(directory, 'public'), 'dir');
    await writeFile(join(cases, id + '.yaml'), JSON.stringify(input));
    const writer = resolve('scripts/record-improvement-decision.mjs');
    const publishedKey = reviewCase(id, input, new Map()).current.key;
    const request = { id, round: 1, proposal: publishedKey, action: 'apply', option: 'current' };
    const send = (value) => spawnSync(process.execPath, [writer], {
      cwd: directory, env: { ...process.env, ATLAS_DECISION: JSON.stringify(value) }, encoding: 'utf8',
    });
    assert.equal(send({ ...request, proposal: '0'.repeat(64) }).status, 1);
    assert.equal(send({ ...request, round: 2 }).status, 1);
    assert.equal(send({ ...request, option: 'unknown' }).status, 1);
    assert.equal(send({ ...request, id: '../' }).status, 1);
    assert.equal(send(request).status, 0);
    const file = join(stored, id + '-r1.json');
    const saved = await readFile(file, 'utf8');
    assert.equal(JSON.parse(saved).option, 'current');
    assert.equal(JSON.parse(saved).reason, undefined);
    assert.equal(send(request).status, 0);
    assert.equal(send({ ...request, option: 'candidate' }).status, 1);
    assert.equal(await readFile(file, 'utf8'), saved);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
