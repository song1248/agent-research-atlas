import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readReview, sealReview, reviewJob } from '../improvement-status.mjs';

const example = {
  number: 1, title: '그림 링크 표시', user: { login: 'song1248' }, state: 'open',
  body: [
    '<!-- atlas-review reader-task r1 -->',
    '',
    '![현재와 시안](https://github.com/user-attachments/assets/example)',
    '',
    '- [ ] 현행 유지 <!-- atlas-choice apply/current -->',
    '- [ ] 시안 승인 <!-- atlas-choice apply/candidate -->',
    '- [ ] 다시 조사 <!-- atlas-choice revisit -->',
    '- [ ] 조사 결과만 정리 <!-- atlas-choice record -->',
    '- [ ] 보류 <!-- atlas-choice defer -->',
  ].join('\n'),
};
const sealed = { ...example, body: sealReview(example) };
const choose = (...labels) => ({
  ...sealed, body: labels.reduce((result, label) => result.replace('- [ ] ' + label, '- [x] ' + label), sealed.body),
});

test('한 체크만 운영자의 결정으로 읽고 승인 대상을 구별한다', () => {
  assert.equal(readReview(sealed).decision, undefined);
  for (const [label, choice] of [['현행 유지', 'apply/current'], ['시안 승인', 'apply/candidate'], ['다시 조사', 'revisit'], ['조사 결과만 정리', 'record'], ['보류', 'defer']]) {
    assert.equal(readReview(choose(label)).decision.choice, choice);
  }
  assert.equal(readReview(choose('시안 승인', '보류')).decision, undefined);
  assert.equal(readReview(choose('시안 승인', '보류')).status, '선택 하나로 정리 필요');
});

test('공개한 회차, 제목, 비교 이미지와 항목이 바뀌면 기존 체크를 사용하지 않는다', () => {
  const voted = choose('시안 승인');
  assert.equal(readReview({ ...voted, title: '다른 안건' }).decision, undefined);
  for (const [before, after] of [['r1', 'r2'], ['/example', '/edited'], ['시안 승인', '다른 안 승인']]) {
    const changed = { ...voted, body: voted.body.replace(before, after) };
    assert.equal(readReview(changed).status, '비교안 재확인 필요');
    assert.equal(readReview(changed).decision, undefined);
  }
  assert.throws(() => sealReview({ ...example, body: example.body.replace('[ ]', '[x]') }));
  assert.throws(() => readReview({ ...voted, user: { login: 'other' } }));
  assert.equal(readReview({ ...voted, body: voted.body.replace(/^.*atlas-snapshot .*$/m, '') }).decision, undefined);
});

test('자동 처리는 운영자 댓글이 안정된 뒤 읽고 같은 결정의 처리 결과를 재사용한다', () => {
  const earlier = '2026-12-13T10:00:00Z';
  const later = '2026-12-13T10:02:00Z';
  const now = Date.parse('2026-12-13T10:05:00Z');
  const issue = { ...choose('시안 승인'), updated_at: earlier };
  const feedback = { id: 7, user: { login: 'song1248' }, author_association: 'OWNER', body: '한 곳에 시범 적용', updated_at: later };
  const other = { ...feedback, id: 8, user: { login: 'other' }, body: '다른 제안' };
  assert.equal(reviewJob(issue, [feedback], Date.parse('2026-12-13T10:03:00Z')), undefined);

  const initial = reviewJob(issue, [feedback, other], now);
  assert.equal(initial.feedback.length, 1);
  assert.equal(initial.feedback[0].body, feedback.body);
  assert.equal(initial.resultUrl, undefined);
  const edited = reviewJob(issue, [{ ...feedback, body: '줄바꿈도 확인' }], now);
  assert.equal(edited.key, initial.key);
  assert.notEqual(edited.inputVersion, initial.inputVersion);
  const completed = { ...feedback, body: `확인 완료\n\n<!-- atlas-result ${initial.key} -->`, html_url: 'https://example.com/result' };
  const resumed = reviewJob(issue, [feedback, completed], now);
  assert.equal(resumed.resultUrl, completed.html_url);
  assert.equal(resumed.inputVersion, initial.inputVersion);

  const deferred = { ...choose('보류'), updated_at: earlier };
  const holdKey = reviewJob(deferred, [], now).key;
  assert.equal(reviewJob(deferred, [{ ...completed, body: `<!-- atlas-result ${holdKey} -->` }], now), undefined);
  assert.equal(reviewJob({ ...choose('시안 승인', '다시 조사'), updated_at: earlier }, [], now), undefined);
});
