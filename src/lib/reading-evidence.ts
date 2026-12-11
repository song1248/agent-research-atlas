export function connectEvidence(
  view: HTMLElement,
  content: HTMLElement,
  openPanel: (trigger: HTMLButtonElement) => void,
) {
  const picker = view.querySelector('select')!;
  const options = Array.from(picker.options);
  const quote = view.querySelector<HTMLElement>('[data-evidence-quote]')!;
  const title = view.querySelector<HTMLElement>('[data-evidence-title]')!;
  const use = view.querySelector<HTMLElement>('[data-evidence-use]')!;
  const figure = view.querySelector('figure')!;
  const image = figure.querySelector('img')!;
  const caption = figure.querySelector('figcaption')!;
  const excerpt = view.querySelector<HTMLElement>('[data-evidence-excerpt]')!;
  const link = view.querySelector('a')!;
  const frame = view.querySelector('iframe')!;
  const pdfButton = view.querySelector('button')!;
  const locations = new Map<string, HTMLOptionElement[]>();

  for (const option of options) {
    for (const id of option.dataset.claimRefs!.split(' ')) {
      const entries = locations.get(id) ?? [];
      entries.push(option);
      locations.set(id, entries);
    }
  }

  function closePdf() {
    if (frame.hasAttribute('src')) frame.removeAttribute('src');
    frame.hidden = true;
    pdfButton.setAttribute('aria-expanded', 'false');
    pdfButton.textContent = 'PDF 미리보기';
  }

  function showPdf(url: string) {
    frame.title = `${picker.selectedOptions[0].dataset.title} 원문 PDF`;
    if (frame.getAttribute('src') !== url) frame.src = url;
    frame.hidden = false;
    pdfButton.setAttribute('aria-expanded', 'true');
    pdfButton.textContent = 'PDF 접기';
  }

  function showLocation() {
    const { href, title: sourceTitle, label, use: purpose, pdf, excerpt: text, image: src, alt, credit } =
      picker.selectedOptions[0].dataset;
    title.textContent = [label, sourceTitle].filter(Boolean).join(' · ');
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

  picker.addEventListener('change', showLocation);
  pdfButton.addEventListener('click', () => {
    if (frame.hidden) showPdf(picker.selectedOptions[0].dataset.pdf!);
    else closePdf();
  });

  for (const claim of content.querySelectorAll<HTMLElement>('[data-claim]')) {
    const entries = locations.get(claim.id);
    if (!entries?.length) continue;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'claim-evidence';
    button.setAttribute('aria-label', '이 문장의 근거 보기');
    button.setAttribute('aria-controls', 'reader-panel');
    button.setAttribute('aria-expanded', 'false');
    claim.append(button);

    button.addEventListener('click', () => {
      quote.textContent = claim.textContent?.trim() ?? '';
      for (const option of options) {
        option.disabled = !entries.includes(option);
        option.hidden = option.disabled;
      }
      picker.value = entries[0].value;
      const label = view.querySelector<HTMLLabelElement>('label')!;
      picker.hidden = label.hidden = entries.length === 1;
      title.hidden = !picker.hidden;
      openPanel(button);
      showLocation();
    });
  }

  return closePdf;
}
