import { readFile, rename, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';

const registry = new URL('../content/references/library.yaml', import.meta.url);
const snapshot = new URL('../content/references/citations.json', import.meta.url);
const sources = parse(await readFile(registry, 'utf8'));
const previous = JSON.parse(await readFile(snapshot, 'utf8').catch((error) => {
  if (error.code === 'ENOENT') return '{}';
  throw error;
}));
const checkedAt = new Date().toISOString();
const results = {};
const failures = [];

for (const { id, doi } of sources) {
  if (!doi) continue;
  const key = doi.toLowerCase();
  if (Object.hasOwn(results, key)) continue;
  try {
    const endpoint = 'https://api.crossref.org/works/' + encodeURIComponent(doi);
    const response = await fetch(endpoint, {
      headers: { 'User-Agent': 'AgentResearchAtlas/1.0 (https://github.com/song1248/agent-research-atlas)' },
      signal: AbortSignal.timeout(12000),
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const { message } = await response.json();
    const count = message['is-referenced-by-count'];
    if (message.DOI?.toLowerCase() !== key || !Number.isSafeInteger(count) || count < 0) {
      throw new Error('Unexpected DOI or citation count');
    }
    results[key] = { count, checkedAt };
    console.log(id, count, message.type, message.page ?? '', message['article-number'] ?? '');
  } catch (error) {
    if (Object.hasOwn(previous, key)) results[key] = previous[key];
    failures.push([id, error.message]);
  }
}

const temporary = new URL(snapshot.href + '.' + process.pid + '.tmp');
const sorted = Object.fromEntries(Object.entries(results).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(temporary, JSON.stringify(sorted, null, 2) + '\n', { flag: 'wx' });
await rename(temporary, snapshot);
for (const [id, message] of failures) console.error(id + ': ' + message);
if (failures.length) process.exitCode = 1;
