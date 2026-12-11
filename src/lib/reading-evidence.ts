export function connectEvidence(
  view: HTMLElement,
  content: HTMLElement,
  openPanel: (trigger: HTMLElement) => void,
) {
  const picker = view.querySelector('select')!;
  const label = view.querySelector('label')!;
  const options = Array.from(picker.options);
  const quote = view.querySelector<HTMLElement>('[data-evidence-quote]')!;
  const title = view.querySelector<HTMLElement>('[data-evidence-title]')!;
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
  let activeBlock: HTMLElement | undefined;

  function keepBlockVisible(block: HTMLElement) {
    if (activeBlock !== block) return;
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
    const block = activeBlock;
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
    title.textContent = [sourceLabel, sourceTitle].filter(Boolean).join(' · ');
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

  const blocks = new Map<HTMLElement, () => void>();
  for (const block of content.querySelectorAll<HTMLElement>('[data-claim]')) {
    const entries = options.filter((option) => option.dataset.claimRefs!.split(' ').includes(block.id));
    if (!entries.length) continue;

    const anchor = document.createElement('a');
    anchor.className = 'evidence-anchor';
    anchor.href = `#${block.id}`;
    anchor.setAttribute('aria-label', '이 문단의 근거 보기');
    anchor.setAttribute('aria-controls', 'reader-panel');
    anchor.setAttribute('aria-expanded', 'false');
    block.setAttribute('data-evidence-block', '');
    block.append(anchor);

    function reveal() {
      const sameBlock = activeBlock === block;
      activeBlock?.removeAttribute('data-evidence-active');
      activeBlock = block;
      block.setAttribute('data-evidence-active', '');
      passage.href = anchor.href;
      if (location.hash !== anchor.hash) history.replaceState(history.state, '', anchor.hash);

      quote.textContent = block.textContent?.trim() ?? '';
      if (!sameBlock) {
        for (const option of options) {
          option.disabled = !entries.includes(option);
          option.hidden = option.disabled;
        }
        picker.value = entries[0].value;
        picker.hidden = label.hidden = entries.length === 1;
        title.hidden = !picker.hidden;
      }
      openPanel(anchor);
      panel.scrollTop = 0;
      showLocation();
      requestAnimationFrame(() => keepBlockVisible(block));
    }

    blocks.set(block, reveal);
    anchor.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      reveal();
    });
  }

  passage.addEventListener('click', (event) => {
    if (!activeBlock || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const top = activeBlock.getBoundingClientRect().top;
    window.scrollBy(0, top - 24);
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
      activeBlock?.removeAttribute('data-evidence-active');
      activeBlock = undefined;
      closePdf();
    },
  };
}
