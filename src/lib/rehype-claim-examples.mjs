function element(tagName, properties, children) {
  return { type: 'element', tagName, properties, children: children.map(value =>
    typeof value === 'string' ? { type: 'text', value } : value) };
}

export default function claimExamples() {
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
      const caption = element('caption', {}, [element('span', { className: ['example-kind'] }, [example.kind]), ' · ', example.title]);
      const rows = example.rows.map(([label, value]) =>
        element('tr', {}, [element('th', { scope: 'row' }, [label]), element('td', {}, [value])]));
      output.push(element('div', { id: 'example-' + claim, className: ['claim-example'], dataReadingExclude: '', dataExampleFor: claim }, [
        element('table', {}, [caption, element('tbody', {}, rows)]), sources,
      ]));
    }
    if (examples.size) file.fail(`본문에 없는 주장에 달린 예시: ${[...examples.keys()].join(', ')}`);
    tree.children = output;
  };
}
