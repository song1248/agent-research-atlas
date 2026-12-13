import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { parseDocument } from 'yaml';

export const repository = 'https://github.com/song1248/agent-research-atlas';
const historyTargets = new Map([
  ['content/references/library.yaml', '자료 등록부'],
  ['content/references/citations.json', '인용수 기록'],
]);
const changeLabels = { A: '추가', M: '수정', D: '삭제' } as const;
const formatDate = new Intl.DateTimeFormat('ko-KR', {
  timeZone: 'Asia/Seoul', dateStyle: 'long', timeStyle: 'short',
});

export type HistoryChange = {
  id?: string;
  workflow?: boolean;
  title: string;
  status: keyof typeof changeLabels;
  label: string;
  revision?: string;
  diff: string;
};
export type HistoryEntry = {
  sha: string;
  date: string;
  time: string;
  summary: string;
  changes: HistoryChange[];
};

function git(...args: string[]) {
  return execFileSync('git', args, { encoding: 'utf8', maxBuffer: 16 * 1024 * 1024 });
}

function noteTitle(path: string, version: string) {
  const id = /^content\/notes\/([a-z0-9-]+)\.(?:md|mdx)$/.exec(path)?.[1];
  if (!id) return undefined;
  const raw = git('show', `${version}:${path}`);
  const frontmatter = /^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(raw)?.[1];
  const title = frontmatter ? parseDocument(frontmatter).get('title') : undefined;
  return { id, title: typeof title === 'string' ? title : id };
}

function loadHistory() {
  const former = new Map<string, string>();
  const history = git(
    'log', '--first-parent', '--diff-merges=first-parent', '--reverse', '--no-renames',
    '--format=%x1e%H%x1f%cI%x1f%s', '--name-status', '--',
    'content/notes', 'content/improvements/*.yaml', 'content/improvement-decisions/*.json', ...historyTargets.keys(),
  ).split('\x1e').filter(Boolean);
  return history.map((entry): HistoryEntry => {
    const [header, ...lines] = entry.trim().split(/\r?\n/);
    const [sha, date, summary] = header.split('\x1f');
    const changes = lines.flatMap<HistoryChange>((line) => {
      const [status, path] = line.split('\t');
      if (status !== 'A' && status !== 'M' && status !== 'D') return [];
      const version = status === 'D' ? former.get(path) : sha;
      const note = version ? noteTitle(path, version) : undefined;
      const caseId = /^content\/improvements\/([a-z0-9-]+)\.yaml$/.exec(path)?.[1];
      const decisionId = /^content\/improvement-decisions\/(.+)-r(\d+)\.json$/.exec(path);
      const caseTitle = caseId && version ? parseDocument(git('show', `${version}:${path}`)).get('title') : undefined;
      const workflowTitle = decisionId ? `운영자 결정 · ${decisionId[1]} ${decisionId[2]}회차` : typeof caseTitle === 'string' ? caseTitle : undefined;
      const title = note?.title ?? workflowTitle ?? historyTargets.get(path);
      if (status === 'D') former.delete(path);
      else former.set(path, sha);
      if (!title) return [];
      const anchor = createHash('sha256').update(path).digest('hex');
      return [{
        id: note?.id,
        workflow: !!workflowTitle,
        title,
        status,
        label: changeLabels[status],
        revision: version ? `${repository}/blob/${version}/${path}` : undefined,
        diff: `${repository}/commit/${sha}#diff-${anchor}`,
      }];
    });
    return { sha, date, time: formatDate.format(new Date(date)), summary, changes };
  }).filter(({ changes }) => changes.length > 0).reverse();
}

let history: HistoryEntry[] | undefined;
export const getHistory = () => history ??= loadHistory();
