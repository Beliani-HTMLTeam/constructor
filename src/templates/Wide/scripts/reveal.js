(() => {
  const ROOT_SELECTOR = '#newsletter .wideLp';
  const GROUP_SELECTOR = '[data-reveal-group]';
  const READY_ATTRIBUTE = 'data-reveal-ready';
  const REVEALED_ATTRIBUTE = 'data-revealed';
  const VIEWPORT_MARGIN = '0px 0px -8% 0px';

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const revealVisibleGroups = (entries, observer) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;

      target.setAttribute(REVEALED_ATTRIBUTE, '');
      observer.unobserve(target);
    }
  };

  const root = document.querySelector(ROOT_SELECTOR);
  const observer = new IntersectionObserver(revealVisibleGroups, { rootMargin: VIEWPORT_MARGIN });

  root.setAttribute(READY_ATTRIBUTE, '');
  root.querySelectorAll(GROUP_SELECTOR).forEach((group) => observer.observe(group));
})();
