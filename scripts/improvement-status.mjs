import { readdirSync, readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { decisionSchema, reviewCase } from '../src/lib/improvement-workflow.ts';

const args = readdirSync('content/improvement-decisions');
for (const name of readdirSync('content/improvements').filter(name => name.endsWith('.yaml'))) {
  const id = name.slice(0, -5);
  const decisions = new Map();
  for (const file of args) {
    const match = new RegExp(`^${id}-r([1-9]\\d*)\\.json$`).exec(file);
    if (match) decisions.set(Number(match[1]), decisionSchema.parse(JSON.parse(readFileSync('content/improvement-decisions/' + file, 'utf8'))));
  }
  const { title, current } = reviewCase(id, parse(readFileSync('content/improvements/' + name, 'utf8')), decisions);
  const { decision, number, status, options } = current;
  const option = options?.find(({ id }) => id === decision?.option)?.name;
  console.log(`${id} · ${number}회차 · ${status}  ${title}`);
  if (option || decision?.reason) console.log([option, decision?.reason].filter(Boolean).join(' · '));
}
