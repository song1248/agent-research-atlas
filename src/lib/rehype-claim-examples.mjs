function element(tagName, properties, children) {
  return { type: 'element', tagName, properties, children: children.map(value =>
    typeof value === 'string' ? { type: 'text', value } : value) };
}

const numbers = new Intl.NumberFormat('ko-KR', { maximumFractionDigits: 10 });

function fieldContent(field, side, base) {
  if (!Array.isArray(field)) {
    const value = field.values[side];
    return [
      element('strong', { className: ['case-number'] }, [numbers.format(value) + field.unit]),
      element('span', { className: ['case-track'], ariaHidden: 'true' }, [
        element('span', { style: `width:${100 * value / field.max}%` }, []),
      ]),
    ];
  }
  const value = field[side + 1];
  if (value === null) return [element('span', { className: ['case-blank'] }, ['빈칸'])];
  if (typeof value === 'string') return [value];
  return [element('img', { src: base.replace(/\/?$/, '/') + value.image, alt: value.alt, loading: 'lazy' }, [])];
}

function casePanels(example, base) {
  const panels = example.conditions.map((label, side) => {
    const fields = example.fields.map(field => element('div', { className: ['case-field'] }, [
      element('dt', {}, [Array.isArray(field) ? field[0] : field.label]),
      element('dd', {}, fieldContent(field, side, base)),
    ]));
    return element('figure', { className: ['case-panel'] }, [
      element('figcaption', {}, [label]),
      element('dl', {}, fields),
    ]);
  });
  return element('div', {
    className: ['comparison-frames', 'case-panels'],
    style: `--case-fields:${example.fields.length}`,
  }, panels);
}

export default function claimExamples({ base = '/' } = {}) {
  return (tree, file) => {
    const data = file.data.astro?.frontmatter;
    if (!data?.kind) return;
    const examples = new Map(Object.entries(data.examples ?? {}));
    const locations = new Map(data.sources.flatMap(source => source.locations.map((location, i) =>
      [location.anchor ?? `${source.id}-${i}`, location.label])));
    const output = [];
    for (const [i, node] of tree.children.entries()) {
      output.push(node);
      const claim = node.properties?.id;
      if (node.tagName !== 'p' || !claim?.startsWith('claim-')) continue;
      const example = examples.get(claim);
      if (!example) file.fail(`비교 예시가 없는 주장: ${claim}`, node);
      examples.delete(claim);
      const refs = example.refs.map((key, index) => {
        if (!locations.has(key)) file.fail(`${claim}: 찾을 수 없는 참고 위치 ${key}`, node);
        return element('a', { href: '#source-' + key, id: `example-${claim}-ref-${index + 1}`, dataSourceKey: key }, [locations.get(key)]);
      });
      const sources = element('p', { className: ['example-sources'] }, ['참고 위치 ', ...refs.flatMap((ref, n) => n ? [' · ', ref] : [ref])]);
      if (example.comparison) {
        const next = tree.children.slice(i + 1).find(child => child.type !== 'text' || child.value.trim());
        if (next?.properties?.id !== 'comparison-' + example.comparison) file.fail(`${claim}: 지정한 전후 화면을 주장 바로 뒤에 두세요.`, node);
        next.properties.dataExampleFor = claim;
        next.children.push(sources);
        continue;
      }
      const titleId = 'example-' + claim + '-title';
      output.push(element('section', {
        id: 'example-' + claim, className: ['claim-example'], dataReadingExclude: '',
        ariaLabelledBy: titleId, dataExampleFor: claim,
      }, [
        element('p', { className: ['example-kind'] }, [example.kind]),
        element('p', { id: titleId, className: ['case-title'] }, [example.title]),
        element('p', { className: ['case-situation'] }, [example.situation]),
        casePanels(example, base), sources,
      ]));
    }
    if (examples.size) file.fail(`본문에 없는 주장에 달린 예시: ${[...examples.keys()].join(', ')}`);
    tree.children = output;
  };
}
