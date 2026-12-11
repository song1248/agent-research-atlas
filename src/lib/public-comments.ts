export function startPublicComments() {
  const status = document.querySelector<HTMLElement>('[data-public-status]')!;
  status.textContent = '공개 댓글을 불러오는 중…';
  status.hidden = false;

  function showError() {
    window.clearTimeout(timeout);
    status.textContent = '공개 댓글을 불러오지 못했습니다. 페이지를 새로고침해 다시 시도할 수 있습니다.';
  }

  const timeout = window.setTimeout(showError, 15000);
  const host = window as Window & {
    hypothesisConfig?: () => { openSidebar: boolean; theme: 'clean'; onLayoutChange: () => void };
  };
  host.hypothesisConfig = () => ({
    openSidebar: true,
    theme: 'clean',
    onLayoutChange() {
      window.clearTimeout(timeout);
      status.hidden = true;
    },
  });

  const script = document.createElement('script');
  script.src = 'https://hypothes.is/embed.js';
  script.async = true;
  script.addEventListener('error', showError);
  document.body.append(script);
}
