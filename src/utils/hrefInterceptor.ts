import type { Router } from 'vue-router';

export function installHrefInterceptor(router: Router) {
  document.addEventListener('click', (e) => {
    const target = (e.target as HTMLElement | null)?.closest('a');
    if (!target) return;
    const href = target.getAttribute('href');
    if (!href) return;
    if (target.target === '_blank') return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('javascript:') ||
      href.startsWith('data:') ||
      /^[a-z][a-z0-9+.-]*:/i.test(href)
    ) {
      return;
    }
    e.preventDefault();
    void router.push(href);
  });
}
