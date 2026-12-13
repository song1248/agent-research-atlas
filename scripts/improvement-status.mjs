import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const owner = 'song1248';
const repo = `repos/${owner}/agent-research-atlas-ops`;
const header = /^<!-- atlas-review ([a-z0-9]+(?:-[a-z0-9]+)*) r([1-9]\d*) -->$/gm;
const choiceLine = /^- \[([ xX])\] (.+?) <!-- atlas-choice (apply\/[a-z0-9]+(?:-[a-z0-9]+)*|revisit|record|defer) -->$/gm;
const sealLine = /\n\n<!-- atlas-snapshot ([a-f0-9]{64}) -->$/;
const resultLine = /^<!-- atlas-result ([a-f0-9]{64}) -->$/m;
const settleMs = 90_000;

const hash = value => createHash('sha256').update(JSON.stringify(value)).digest('hex');

function inspect(issue) {
  const body = (issue.body ?? '').replaceAll('\r\n', '\n').trimEnd();
  const headers = [...body.matchAll(header)];
  if (!headers.length) return;
  const bad = message => { throw new Error(`#${issue.number} · ${message}`); };
  if (headers.length !== 1 || issue.user?.login !== owner) bad('안건의 회차와 작성자를 확인하세요.');
  const [, id, number] = headers[0];
  const round = Number(number);
  const content = body.replace(sealLine, '');
  const choices = [...content.matchAll(choiceLine)];
  const keys = choices.map(([, , , key]) => key);
  if (!['revisit', 'record', 'defer'].every(key => keys.includes(key)) ||
      keys.filter(key => key.startsWith('apply/')).length < 2 ||
      new Set(keys).size !== keys.length || choices.length !== [...content.matchAll(/<!-- atlas-choice /g)].length) {
    bad('결정 항목이나 중복된 선택지를 확인하세요.');
  }
  const canonical = content.replace(choiceLine, (line) => '- [ ]' + line.slice(5));
  const digest = hash([issue.title, canonical]);
  return { id, round, choices, body, digest, saved: sealLine.exec(body)?.[1] };
}

export function sealReview(issue) {
  const draft = inspect(issue);
  if (!draft || draft.saved || draft.choices.some(([, check]) => check !== ' ')) {
    throw new Error('아직 결정이 없는 새 회차만 검토 요청 상태로 만들 수 있습니다.');
  }
  return `${draft.body}\n\n<!-- atlas-snapshot ${draft.digest} -->\n`;
}

export function readReview(issue) {
  const draft = inspect(issue);
  if (!draft) return;
  const selected = draft.choices.filter(([, check]) => check !== ' ');
  const ready = draft.saved === draft.digest;
  return {
    id: draft.id, round: draft.round, number: issue.number, title: issue.title, state: issue.state,
    url: issue.html_url, snapshot: draft.digest,
    decision: ready && selected.length === 1 ? { choice: selected[0][3], label: selected[0][2] } : undefined,
    status: !ready ? '비교안 재확인 필요' : selected.length > 1 ? '선택 하나로 정리 필요' : selected.length ? selected[0][2] : '결정 대기',
  };
}

export function reviewJob(issue, comments, now = Date.now()) {
  const review = readReview(issue);
  if (!review?.decision || review.state !== 'open') return;

  const key = hash([review.number, review.id, review.round, review.snapshot, review.decision.choice]);
  const owners = comments.filter(comment => comment.user?.login === owner && comment.author_association === 'OWNER');
  const result = owners.find(comment => resultLine.exec(comment.body ?? '')?.[1] === key);
  if (result && review.decision.choice === 'defer') return;
  const feedback = owners
    .filter(comment => !resultLine.test(comment.body ?? ''))
    .map(({ id, body, updated_at, html_url }) => ({ id, body, updatedAt: updated_at, url: html_url }));
  const lastUpdate = Math.max(...[issue.updated_at, ...feedback.map(comment => comment.updatedAt)]
    .map(date => Date.parse(date)).filter(Number.isFinite));
  if (!result && (!Number.isFinite(lastUpdate) || now - lastUpdate < settleMs)) return;

  return {
    ...review,
    key,
    inputVersion: hash([key, feedback]),
    feedback,
    resultUrl: result?.html_url,
  };
}

function gh(path, args = []) {
  return JSON.parse(execFileSync('gh', ['api', path, ...args], { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 }));
}

function assertPrivate() {
  const metadata = gh(repo);
  const account = gh('user');
  if (metadata.visibility !== 'private' || metadata.owner.login !== owner || account.login !== owner) {
    throw new Error('개인 비공개 저장소와 운영자 GitHub 계정을 확인하세요.');
  }
}

function main(args) {
  assertPrivate();
  if (args[0] === '--seal' && args.length === 2 && /^[1-9]\d*$/.test(args[1])) {
    const path = repo + '/issues/' + args[1];
    const issue = gh(path);
    if (issue.state !== 'open' || issue.pull_request) throw new Error('열린 안건 이슈를 지정하세요.');
    const body = sealReview(issue);
    gh(path, ['--method', 'PATCH', '-f', 'body=' + body]);
    console.log(`#${issue.number} · 결정 대기`);
    return;
  }
  const queue = args.length === 1 && args[0] === '--queue';
  if (args.length && !queue) throw new Error('사용법: node scripts/improvement-status.mjs [--queue | --seal 이슈번호]');
  const issues = gh(repo + '/issues?state=all&per_page=100', ['--paginate', '--slurp']).flat();
  const latest = new Map();
  const rounds = new Set();
  for (const issue of issues) {
    if (issue.pull_request) continue;
    const review = readReview(issue);
    if (!review) continue;
    const key = `${review.id}/${review.round}`;
    if (rounds.has(key)) throw new Error(`같은 안건과 회차가 두 번 등록되었습니다. ${key}`);
    rounds.add(key);
    if (!latest.has(review.id) || latest.get(review.id).review.round < review.round) latest.set(review.id, { review, issue });
  }
  const open = [...latest.values()].filter(({ review }) => review.state === 'open');
  if (queue) {
    const jobs = open.flatMap(({ review, issue }) => {
      if (!review.decision) return [];
      const comments = gh(`${repo}/issues/${review.number}/comments?per_page=100`, ['--paginate', '--slurp']).flat();
      const job = reviewJob(issue, comments);
      return job ? [job] : [];
    });
    console.log(JSON.stringify(jobs, null, 2));
    return;
  }
  for (const { review } of open) {
    const { number, round, title, status, url } = review;
    console.log(`#${number} · ${round}회차 · ${status} · ${title}\n${url}`);
  }
  if (!open.length) console.log('열린 개선 안건이 없습니다.');
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) main(process.argv.slice(2));
