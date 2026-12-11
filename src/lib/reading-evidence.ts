export function connectEvidence(
  view: HTMLElement,
  content: HTMLElement,
  openPanel: (trigger: HTMLElement) => void,
) {
  const picker = view.querySelector('select')!;
  const label = view.querySelector('label')!;
  const options = Array.from(picker.options);
  const title = view.querySelector<HTMLElement>('[data-evidence-title]')!;
  const documentTitle = view.querySelector<HTMLElement>('[data-evidence-document]')!;
  const use = view.querySelector<HTMLElement>('[data-evidence-use]')!;
  const figure = view.querySelector('figure')!;
  const image = figure.querySelector('img')!;
  const caption = figure.querySelector('figcaption')!;
  const excerpt = view.querySelector<HTMLElement>('[data-evidence-excerpt]')!;
  const link = view.querySelector<HTMLAnchorElement>('[data-evidence-link]')!;
  const passage = view.querySelector<HTMLAnchorElement>('[data-evidence-passage]')!;
  const pdfButton = view.querySelector('button')!;
  const panel = view.closest<HTMLElement>('.reader-panel')!;
  let frame = view.querySelector('iframe')!;
  let active: { block: HTMLElement; trigger: HTMLAnchorElement } | undefined;

  function keepBlockVisible(block: HTMLElement) {
    if (active?.block !== block) return;
    const rect = block.getBoundingClientRect();
    const panelRect = panel.getBoundingClientRect();
    const bottom = panelRect.left >= rect.right ? innerHeight : panelRect.top;
    if (rect.top < 12 || rect.bottom > bottom - 12) {
      window.scrollBy(0, rect.top - Math.min(60, bottom / 4));
    }
  }

  function closePdf() {
    if (frame.hasAttribute('src')) frame.removeAttribute('src');
    frame.hidden = true;
    pdfButton.setAttribute('aria-expanded', 'false');
    pdfButton.textContent = 'PDF 미리보기';
  }

  function showPdf(url: string) {
    // A new browsing context reopens the destination even after scrolling inside this PDF.
    const viewer = frame.hasAttribute('src') ? frame.cloneNode(false) as HTMLIFrameElement : frame;
    const block = active?.block;
    if (block) viewer.addEventListener('load', () => {
      if (viewer === frame) keepBlockVisible(block);
    }, { once: true });
    viewer.title = `${picker.selectedOptions[0].dataset.title} 원문 PDF`;
    viewer.src = url;
    viewer.hidden = false;
    if (viewer !== frame) {
      frame.replaceWith(viewer);
      frame = viewer;
    }
    pdfButton.setAttribute('aria-expanded', 'true');
    pdfButton.textContent = 'PDF 접기';
  }

  function showLocation() {
    const { href, title: sourceTitle, label: sourceLabel, use: purpose, pdf, excerpt: text, image: src, alt, credit } =
      picker.selectedOptions[0].dataset;
    title.textContent = sourceLabel ?? '';
    documentTitle.textContent = sourceTitle ?? '';
    use.textContent = purpose ?? '';
    link.href = href!;
    pdfButton.hidden = !pdf;
    excerpt.hidden = !text;
    excerpt.lastElementChild!.textContent = text ?? '';
    figure.hidden = !src;
    if (src) {
      image.alt = alt ?? '';
      image.src = src;
      caption.textContent = credit ?? '';
    } else {
      image.removeAttribute('src');
    }
    if (pdf && !src) showPdf(pdf);
    else closePdf();
  }

  function clearSelection() {
    active?.block.removeAttribute('data-evidence-active');
    active?.trigger.removeAttribute('data-source-active');
  }

  function openSource(block: HTMLElement, trigger: HTMLAnchorElement, entries: HTMLOptionElement[]) {
    const sameTrigger = active?.trigger === trigger;
    clearSelection();
    active = { block, trigger };
    block.setAttribute('data-evidence-active', '');
    trigger.setAttribute('data-source-active', '');
    const hash = `#${trigger.id || block.id}`;
    passage.href = hash;
    if (location.hash !== hash) history.replaceState(history.state, '', hash);

    if (!sameTrigger) {
      for (const option of options) {
        option.disabled = !entries.includes(option);
        option.hidden = option.disabled;
      }
      picker.value = entries[0].value;
      picker.hidden = label.hidden = entries.length === 1;
      title.hidden = !picker.hidden;
    }
    openPanel(trigger);
    panel.scrollTop = 0;
    showLocation();
    requestAnimationFrame(() => keepBlockVisible(block));
  }

  function bindLink(anchor: HTMLAnchorElement, reveal: () => void) {
    anchor.setAttribute('aria-controls', 'reader-panel');
    anchor.setAttribute('aria-expanded', 'false');
    anchor.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      reveal();
    });
  }

  const blocks = new Map<HTMLElement, () => void>();
  const claims = new Map<string, HTMLOptionElement[]>();
  for (const option of options) {
    for (const id of (option.dataset.claimRefs ?? '').split(' ').filter(Boolean)) {
      const entries = claims.get(id) ?? [];
      entries.push(option);
      claims.set(id, entries);
    }
  }
  for (const block of content.querySelectorAll<HTMLElement>('[data-claim]')) {
    const entries = claims.get(block.id);
    if (!entries) continue;

    const anchor = document.createElement('a');
    anchor.className = 'evidence-anchor';
    anchor.href = `#${block.id}`;
    anchor.setAttribute('aria-label', '이 문단의 근거 보기');
    block.setAttribute('data-evidence-block', '');
    block.append(anchor);

    const reveal = () => openSource(block, anchor, entries);
    blocks.set(block, reveal);
    bindLink(anchor, reveal);
  }

  const byKey = new Map(options.map((option) => [option.value, option]));
  const inlineLinks = new Map<string, () => void>();
  const article = content.closest('article')!;
  for (const anchor of article.querySelectorAll<HTMLAnchorElement>('a[data-source-key]')) {
    const entry = byKey.get(anchor.dataset.sourceKey!);
    if (!entry) continue;
    const block = anchor.closest<HTMLElement>('p, h2, h3, li') ?? anchor;
    const reveal = () => openSource(block, anchor, [entry]);
    bindLink(anchor, reveal);
    if (anchor.id) {
      anchor.href = `#${anchor.id}`;
      inlineLinks.set(anchor.id, reveal);
    }
  }

  function openLinkedSource() {
    inlineLinks.get(location.hash.slice(1))?.();
  }
  window.addEventListener('hashchange', openLinkedSource);
  requestAnimationFrame(openLinkedSource);

  passage.addEventListener('click', (event) => {
    if (!active || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const top = active.block.getBoundingClientRect().top;
    window.scrollBy(0, top - 24);
    active.trigger.focus({ preventScroll: true });
  });
  picker.addEventListener('change', showLocation);
  pdfButton.addEventListener('click', () => {
    if (frame.hidden) showPdf(picker.selectedOptions[0].dataset.pdf!);
    else closePdf();
  });

  return {
    revealFrom(target: Element) {
      const block = target.closest<HTMLElement>('[data-evidence-block]');
      if (block) blocks.get(block)?.();
    },
    close() {
      clearSelection();
      active = undefined;
      closePdf();
    },
  };
}
