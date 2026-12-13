export interface ReadingAnchor {
  exact: string;
  prefix: string;
  suffix: string;
  offset: number;
}

function readingTextWalker(root: HTMLElement | DocumentFragment) {
  return document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (node instanceof Element) {
        return node.hasAttribute('data-reading-exclude') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_SKIP;
      }
      return NodeFilter.FILTER_ACCEPT;
    },
  });
}

function readingText(root: HTMLElement | DocumentFragment) {
  const walker = readingTextWalker(root);
  let text = '';
  for (let node = walker.nextNode(); node; node = walker.nextNode()) text += node.nodeValue ?? '';
  return text;
}

export function captureAnchor(root: HTMLElement, range: Range): ReadingAnchor | undefined {
  if (range.collapsed || !root.contains(range.startContainer) || !root.contains(range.endContainer)) return;
  for (const node of [range.startContainer, range.endContainer]) {
    const element = node instanceof Element ? node : node.parentElement;
    if (element?.closest('[data-reading-exclude]')) return;
  }

  const exact = readingText(range.cloneContents());
  if (!exact.trim()) return;
  const before = new Range();
  before.selectNodeContents(root);
  before.setEnd(range.startContainer, range.startOffset);
  const offset = readingText(before.cloneContents()).length;
  const text = readingText(root);
  return {
    exact,
    offset,
    prefix: text.slice(Math.max(0, offset - 48), offset),
    suffix: text.slice(offset + exact.length, offset + exact.length + 48),
  };
}

function contextMatches(text: string, index: number, { exact, prefix, suffix }: ReadingAnchor) {
  const left = text.slice(Math.max(0, index - prefix.length), index);
  const end = index + exact.length;
  const right = text.slice(end, end + suffix.length);
  return Number(left.endsWith(prefix) && Boolean(prefix)) + Number(right.startsWith(suffix) && Boolean(suffix));
}

function findOffset(text: string, anchor: ReadingAnchor) {
  if (text.startsWith(anchor.exact, anchor.offset) &&
      contextMatches(text, anchor.offset, anchor) === Number(Boolean(anchor.prefix)) + Number(Boolean(anchor.suffix))) {
    return anchor.offset;
  }
  const candidates = [];
  for (let index = text.indexOf(anchor.exact); index !== -1; index = text.indexOf(anchor.exact, index + 1)) {
    candidates.push({ index, score: contextMatches(text, index, anchor) });
  }
  candidates.sort((a, b) => b.score - a.score);
  if (candidates.length === 1 || (candidates.length > 1 && candidates[0].score > candidates[1].score)) {
    return candidates[0].index;
  }
}

export function restoreRange(root: HTMLElement, anchor: ReadingAnchor): Range | undefined {
  const start = findOffset(readingText(root), anchor);
  if (start === undefined) return;
  const end = start + anchor.exact.length;
  const walker = readingTextWalker(root);
  const range = new Range();
  let offset = 0;
  let started = false;

  for (let node = walker.nextNode() as Text | null; node; node = walker.nextNode() as Text | null) {
    const next = offset + node.length;
    if (!started && start < next) {
      range.setStart(node, start - offset);
      started = true;
    }
    if (started && end <= next) {
      range.setEnd(node, end - offset);
      return range;
    }
    offset = next;
  }
}
