const commitUrl = 'https://github.com/song1248/agent-research-atlas/commit/';
const comparisonLink = /^#comparison-[a-z0-9]+(?:-[a-z0-9]+)*$/;

function element(tagName, properties, children = []) {
  return {
    type: 'element',
    tagName,
    properties,
    children: children.map((child) => typeof child === 'string' ? { type: 'text', value: child } : child),
  };
}

function renderComparison({ id, title, width, height, before, after }, base, first) {
  const headingId = `comparison-${id}-title`;
  const frames = [['이전', before], ['이후', after]].map(([label, frame]) => {
    const revision = frame.revision.slice(0, 7);
    const src = base + frame.image;
    const marks = frame.marks.map(({ box: [left, top, width, height] }, index) =>
      element('span', {
        className: ['comparison-mark'],
        ariaHidden: 'true',
        style: `left:${left}%;top:${top}%;width:${width}%;height:${height}%`,
      }, [element('span', {}, [String(index + 1)])]),
    );
    return element('figure', {}, [
      element('figcaption', {}, [
        element('strong', {}, [label]),
        element('a', { href: commitUrl + frame.revision, ariaLabel: `${label} 버전 ${revision}` }, [
          element('code', {}, [revision]),
        ]),
      ]),
      element('a', {
        className: ['comparison-image'],
        href: src,
        dataComparisonImage: '',
        ariaLabel: `${title} · ${label} 화면 확대`,
      }, [element('img', { src, alt: frame.alt, width, height, loading: 'lazy', decoding: 'async' }), ...marks]),
      element('ol', { className: ['comparison-notes'] }, frame.marks.map(({ label }) => element('li', {}, [label]))),
    ]);
  });
  return element('section', {
    className: ['note-comparison'],
    id: `comparison-${id}`,
    ariaLabelledBy: headingId,
    dataReadingExclude: '',
  }, [
    element('p', { id: headingId, className: ['comparison-title'] }, [
      ...(first ? [element('span', { id: 'screen-comparisons' })] : []),
      title,
    ]),
    element('div', { className: ['comparison-frames'] }, frames),
  ]);
}

export default function inlineComparisons({ base }) {
  return (tree, file) => {
    const frames = file.data.astro?.frontmatter?.comparisons ?? [];
    const byHref = new Map(frames.map((frame) => [`#comparison-${frame.id}`, frame]));
    if (byHref.size !== frames.length) file.fail('비교 ID는 한 글에서 한 번만 등록할 수 있습니다.');
    const used = new Set();
    let previous;
    tree.children = tree.children.map((node) => {
      if (node.type === 'text' && !node.value.trim()) return node;
      const link = node.type === 'element' && node.tagName === 'p' && node.children.length === 1 && node.children[0];
      const href = link?.tagName === 'a' && link.properties.href;
      let output = node;
      if (comparisonLink.test(href) && link.children[0]?.value === '전후 화면') {
        if (!byHref.has(href)) file.fail(`등록되지 않은 전후 비교: ${href}`, node);
        if (used.has(href)) file.fail(`전후 비교가 두 번 들어갔습니다: ${href}`, node);
        if (previous?.tagName !== 'p') file.fail(`비교를 설명 문단 바로 다음에 배치하세요: ${href}`, node);
        used.add(href);
        output = renderComparison(byHref.get(href), base.replace(/\/?$/, '/'), used.size === 1);
      }
      previous = output;
      return output;
    });
    for (const href of byHref.keys()) {
      if (!used.has(href)) file.fail(`본문에 전후 비교 위치를 표시하세요: [전후 화면](${href})`);
    }
  };
}
