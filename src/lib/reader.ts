import { captureAnchor, restoreRange, type ReadingAnchor } from './reading-anchor';
import { connectEvidence } from './reading-evidence';
import { startPublicComments } from './public-comments';

interface Annotation {
  id: string;
  anchor: ReadingAnchor;
  comment: string;
  important: boolean;
}

function isAnnotation(value: Partial<Annotation> | null): value is Annotation {
  const anchor = value?.anchor;
  return typeof value?.id === 'string' && typeof value.comment === 'string' && typeof value.important === 'boolean' &&
    typeof anchor?.exact === 'string' && Boolean(anchor.exact.trim()) &&
    typeof anchor.prefix === 'string' && typeof anchor.suffix === 'string' &&
    Number.isSafeInteger(anchor.offset) && anchor.offset >= 0;
}

export function startReader() {
  if (new URLSearchParams(location.search).get('comments') === 'public') {
    startPublicComments();
    return;
  }

  const content = document.querySelector<HTMLElement>('[data-reading-content]')!;
  const panel = document.querySelector<HTMLElement>('#reader-panel')!;
  const opener = document.querySelector<HTMLButtonElement>('[data-reader-open]')!;
  const heading = panel.querySelector('h2')!;
  const annotationsView = panel.querySelector<HTMLElement>('[data-annotations-view]')!;
  const evidenceView = panel.querySelector<HTMLElement>('[data-evidence-view]')!;
  const form = panel.querySelector('form')!;
  const input = form.querySelector('textarea')!;
  const empty = panel.querySelector<HTMLElement>('[data-empty-annotations]')!;
  const status = panel.querySelector<HTMLElement>('[data-storage-error]')!;
  const list = panel.querySelector<HTMLUListElement>('[data-annotation-list]')!;
  const template = document.querySelector<HTMLTemplateElement>('#reader-annotation-item')!;
  const actions = document.querySelector<HTMLElement>('[data-selection-actions]')!;
  const live = document.querySelector<HTMLElement>('[data-reader-live]')!;
  const keyPrefix = `atlas:reader:v1:${panel.dataset.note}:`;

  let trigger: HTMLElement | undefined;
  let pending: ReadingAnchor | undefined;
  let draft: Annotation | undefined;
  let selectingWithPointer = false;
  let completedDrag = false;
  let dragStart: { x: number; y: number; point: [Node, number] } | undefined;
  let matches: { id: string; range: Range }[] = [];

  function reportStorageError() {
    status.textContent = '이 브라우저에서 주석 저장 공간에 접근할 수 없습니다.';
    status.hidden = false;
    live.textContent = status.textContent;
  }

  function loadAnnotations(): Annotation[] {
    try {
      return Object.keys(localStorage).filter((key) => key.startsWith(keyPrefix)).flatMap((key) => {
        try {
          const record = JSON.parse(localStorage.getItem(key) ?? 'null');
          return isAnnotation(record) && key === keyPrefix + record.id ? [record] : [];
        } catch (error) {
          if (error instanceof SyntaxError) return [];
          throw error;
        }
      }).sort((a, b) => a.anchor.offset - b.anchor.offset || a.id.localeCompare(b.id));
    } catch {
      reportStorageError();
      return [];
    }
  }

  function updateAnnotation(annotation: Annotation, remove = false) {
    try {
      if (remove) localStorage.removeItem(keyPrefix + annotation.id);
      else localStorage.setItem(keyPrefix + annotation.id, JSON.stringify(annotation));
      status.hidden = true;
      renderAnnotations();
      return true;
    } catch {
      reportStorageError();
      return false;
    }
  }

  function showPanel(view: 'annotations' | 'evidence', from: HTMLElement = opener) {
    if (from !== trigger) trigger?.setAttribute('aria-expanded', 'false');
    trigger = from;
    trigger.setAttribute('aria-expanded', 'true');
    annotationsView.hidden = view !== 'annotations';
    evidenceView.hidden = view !== 'evidence';
    if (view === 'annotations') evidence.close();
    heading.textContent = view === 'annotations' ? '내 주석' : '이 문단의 근거';
    panel.hidden = false;
    heading.focus({ preventScroll: true });
  }

  const evidence = connectEvidence(evidenceView, content, (anchor) => showPanel('evidence', anchor));

  function closePanel() {
    panel.hidden = true;
    evidence.close();
    trigger?.setAttribute('aria-expanded', 'false');
    trigger?.focus({ preventScroll: true });
    trigger = undefined;
  }

  function beginComment(annotation: Annotation) {
    draft = annotation;
    showPanel('annotations');
    panel.querySelector<HTMLElement>('[data-draft-quote]')!.textContent = annotation.anchor.exact;
    input.value = annotation.comment;
    form.hidden = false;
    input.focus({ preventScroll: true });
    form.scrollIntoView({ block: 'nearest' });
  }

  function cancelComment() {
    form.hidden = true;
    draft = undefined;
  }

  function revealPassage(range: Range) {
    const node = range.startContainer;
    const element = node instanceof HTMLElement ? node : node.parentElement;
    element?.closest('p, li, td, th, h2, h3')?.scrollIntoView({ block: 'center' });
    if (CSS.highlights) CSS.highlights.set('atlas-active', new Highlight(range));
  }

  function renderAnnotations(focusId?: string) {
    const records = loadAnnotations();
    matches = [];
    const highlights: Range[] = [];
    const comments: Range[] = [];
    const items = document.createDocumentFragment();
    let focusTarget: HTMLButtonElement | undefined;
    for (const annotation of records) {
      const range = restoreRange(content, annotation.anchor);
      if (range) {
        matches.push({ id: annotation.id, range });
        if (annotation.important) highlights.push(range);
        if (annotation.comment) comments.push(range);
      }
      const item = template.content.cloneNode(true) as DocumentFragment;
      const passage = item.querySelector<HTMLButtonElement>('[data-find-annotation]')!;
      passage.textContent = annotation.anchor.exact;
      passage.disabled = !range;
      if (range) passage.onclick = () => revealPassage(range);
      item.querySelector<HTMLElement>('[data-orphaned]')!.hidden = Boolean(range);
      const message = item.querySelector<HTMLElement>('[data-annotation-comment]')!;
      message.hidden = !annotation.comment;
      message.textContent = annotation.comment;
      const edit = item.querySelector<HTMLButtonElement>('[data-edit-annotation]')!;
      edit.textContent = annotation.comment ? '댓글 수정' : '댓글 추가';
      edit.onclick = () => beginComment(annotation);
      const important = item.querySelector<HTMLButtonElement>('[data-toggle-important]')!;
      important.setAttribute('aria-pressed', String(annotation.important));
      important.onclick = () => {
        const updated = { ...annotation, important: !annotation.important };
        if (!updated.important && !updated.comment) updateAnnotation(updated, true);
        else updateAnnotation(updated);
        heading.focus({ preventScroll: true });
      };
      item.querySelector<HTMLButtonElement>('[data-delete-annotation]')!.onclick = () => {
        if (updateAnnotation(annotation, true)) {
          heading.focus({ preventScroll: true });
          live.textContent = '주석을 삭제했습니다.';
        }
      };
      if (annotation.id === focusId) focusTarget = range ? passage : edit;
      items.append(item);
    }
    list.replaceChildren(items);
    empty.hidden = records.length > 0;
    if (CSS.highlights) {
      CSS.highlights.set('atlas-comments', new Highlight(...comments));
      CSS.highlights.set('atlas-important', new Highlight(...highlights));
      CSS.highlights.delete('atlas-active');
    }
    if (focusTarget) {
      focusTarget.focus({ preventScroll: true });
      focusTarget.scrollIntoView({ block: 'nearest' });
    }
  }

  function positionActions() {
    if (selectingWithPointer) return;
    const selection = getSelection();
    const range = selection?.rangeCount ? selection.getRangeAt(0) : undefined;
    const anchor = range && captureAnchor(content, range);
    if (!range || !anchor) {
      if (!actions.contains(document.activeElement)) {
        actions.hidden = true;
        pending = undefined;
      }
      return;
    }
    const edge = range.getBoundingClientRect();
    if (edge.bottom < 0 || edge.top > innerHeight) {
      actions.hidden = true;
      return;
    }
    pending = anchor;
    actions.hidden = false;
    const { width, height } = actions.getBoundingClientRect();
    actions.style.left = `${Math.max(8, Math.min(edge.left, innerWidth - width - 8))}px`;
    actions.style.top = `${edge.top - height >= 10 ? edge.top - height - 6 : Math.min(edge.bottom + 6, innerHeight - height - 8)}px`;
  }

  function choose(action: 'highlight' | 'comment') {
    if (!pending) return;
    const anchor = pending;
    pending = undefined;
    actions.hidden = true;
    getSelection()?.removeAllRanges();
    const selectedRange = restoreRange(content, anchor);
    const previous = selectedRange && loadAnnotations().find((item) => {
      if (item.anchor.exact !== anchor.exact) return false;
      const existing = restoreRange(content, item.anchor);
      return existing?.compareBoundaryPoints(Range.START_TO_START, selectedRange) === 0;
    });
    const annotation = previous ?? { id: crypto.randomUUID(), anchor, comment: '', important: false };
    if (action === 'comment') beginComment(annotation);
    else if (updateAnnotation({ ...annotation, important: true })) {
      live.textContent = '중요 표시를 저장했습니다.';
    } else {
      showPanel('annotations');
    }
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!draft || !input.value.trim()) return;
    const updated = { ...draft, comment: input.value.trim() };
    if (updateAnnotation(updated)) {
      cancelComment();
      renderAnnotations(updated.id);
      live.textContent = '댓글을 저장했습니다.';
    }
  });
  form.querySelector('[data-draft-cancel]')!.addEventListener('click', () => {
    cancelComment();
    heading.focus({ preventScroll: true });
  });
  actions.addEventListener('pointerdown', (event) => event.preventDefault());
  actions.querySelector('[data-add-highlight]')!.addEventListener('click', () => choose('highlight'));
  actions.querySelector('[data-add-comment]')!.addEventListener('click', () => choose('comment'));

  opener.hidden = false;
  opener.onclick = () => {
    if (!panel.hidden && !annotationsView.hidden) closePanel();
    else showPanel('annotations');
  };
  panel.querySelector('[data-reader-close]')!.addEventListener('click', closePanel);
  content.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (completedDrag || getSelection()?.toString() || target.closest('a, button')) return;
    const annotation = matches.find(({ range }) => Array.from(range.getClientRects()).some((rect) =>
      rect.left <= event.clientX && event.clientX <= rect.right &&
      rect.top <= event.clientY && event.clientY <= rect.bottom,
    ));
    if (annotation) {
      showPanel('annotations');
      renderAnnotations(annotation.id);
      if (CSS.highlights) CSS.highlights.set('atlas-active', new Highlight(annotation.range));
    } else if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      evidence.revealFrom(target);
    }
  });
  document.addEventListener('selectionchange', positionActions);

  function caretAt(x: number, y: number): [Node, number] | undefined {
    const caret = document.caretPositionFromPoint?.(x, y);
    if (caret && content.contains(caret.offsetNode)) return [caret.offsetNode, caret.offset];
    const range = document.caretRangeFromPoint?.(x, y);
    if (range && content.contains(range.startContainer)) return [range.startContainer, range.startOffset];
  }

  document.addEventListener('pointerdown', (event) => {
    const target = event.target as Element;
    if (event.button !== 0 || !content.contains(target) || target.closest('a, button')) return;
    selectingWithPointer = true;
    completedDrag = false;
    actions.hidden = true;
    const point = event.pointerType === 'mouse' ? caretAt(event.clientX, event.clientY) : undefined;
    dragStart = point && { x: event.clientX, y: event.clientY, point };
  });
  function finishSelection(event: PointerEvent) {
    if (!selectingWithPointer) return;
    selectingWithPointer = false;
    const start = dragStart;
    dragStart = undefined;
    completedDrag = Boolean(start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 6);
    requestAnimationFrame(() => {
      const selection = getSelection();
      // Some desktop browsers move the caret during a drag on Korean text without extending the selection.
      if (event.type === 'pointerup' && start && completedDrag && selection?.isCollapsed) {
        const end = caretAt(event.clientX, event.clientY);
        if (end) selection.setBaseAndExtent(...start.point, ...end);
      }
      positionActions();
    });
  }
  document.addEventListener('pointerup', finishSelection);
  document.addEventListener('pointercancel', finishSelection);
  window.addEventListener('resize', positionActions);
  window.addEventListener('scroll', positionActions, { passive: true });
  window.addEventListener('storage', (event) => {
    if (!event.key || event.key.startsWith(keyPrefix)) renderAnnotations();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (!actions.hidden) {
      getSelection()?.removeAllRanges();
      actions.hidden = true;
      pending = undefined;
    } else if (!panel.hidden) {
      closePanel();
    }
  });
  renderAnnotations();
}
