import { parse } from 'yaml';
import { decisionSchema, reviewCase, type Decision } from './improvement-workflow';
import { getResearch } from './research';

const files = import.meta.glob<string>('../../content/improvements/*.yaml', { eager: true, query: '?raw', import: 'default' });
const records = import.meta.glob<string>('../../content/improvement-decisions/*.json', { eager: true, query: '?raw', import: 'default' });

function loadCases() {
  const decisions = new Map<string, Map<number, Decision>>();
  for (const [path, json] of Object.entries(records)) {
    const match = /\/([a-z0-9]+(?:-[a-z0-9]+)*)-r([1-9]\d*)\.json$/.exec(path);
    if (!match) throw new Error(`결정 파일명 확인: ${path}`);
    const [, id, number] = match;
    const byRound = decisions.get(id) ?? new Map<number, Decision>();
    byRound.set(Number(number), decisionSchema.parse(JSON.parse(json)));
    decisions.set(id, byRound);
  }
  const cases = Object.entries(files).map(([path, yaml]) => {
    const id = /\/([a-z0-9]+(?:-[a-z0-9]+)*)\.yaml$/.exec(path)?.[1];
    if (!id) throw new Error(`개선 안건 파일명 확인: ${path}`);
    const entry = reviewCase(id, parse(yaml), decisions.get(id) ?? new Map());
    decisions.delete(id);
    return entry;
  });
  if (decisions.size) throw new Error(`결정에 해당하는 안건 없음: ${[...decisions.keys()]}`);
  return cases.sort((a, b) => b.current.date.localeCompare(a.current.date) || a.id.localeCompare(b.id));
}

async function validatedCases() {
  const cases = loadCases();
  const { byId } = await getResearch();
  for (const { rounds } of cases) {
    for (const { outcome } of rounds) {
      if (!outcome) continue;
      const note = byId.get(outcome.note);
      if (note?.data.kind !== 'investigation' ||
          (outcome.comparison && !note.data.comparisons.some(({ id }) => id === outcome.comparison))) {
        throw new Error(`조사·적용 노트와 전후 화면 확인: ${outcome.note}`);
      }
    }
  }
  return cases;
}

let verified: ReturnType<typeof validatedCases> | undefined;
export const getImprovements = () => verified ??= validatedCases();
