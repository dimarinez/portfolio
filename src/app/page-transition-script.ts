// Runs in the head, before hydration, so even a cached document receives pagereveal.
// Navigation is entirely native: this script only names the browser's snapshots.
export const pageTransitionScript = String.raw`(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let active;
  const project = (url) => {
    if (!url) return null;
    const parsed = new URL(url, location.href);
    if (parsed.origin !== location.origin) return null;
    return parsed.pathname.match(/^\/work\/([a-z0-9-]+)\/?$/)?.[1] || null;
  };
  const visibleArea = (element) => {
    const r = element.getBoundingClientRect();
    return Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0)) *
      Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
  };
  const prepare = (transition, from, to, incoming) => {
    if (!transition) return;
    if (reduced.matches) {
      transition.ready.catch(() => {});
      transition.skipTransition();
      return;
    }
    active = transition;
    const names = [];
    const name = (element, value) => {
      if (!element || !visibleArea(element)) return;
      element.style.viewTransitionName = value;
      names.push(element);
    };
    const slug = project(to) || project(from);
    if (slug) {
      for (const part of ['title', 'artwork']) {
        const candidates = [...document.querySelectorAll('[data-project-' + part + '="' + slug + '"]')];
        candidates.sort((a, b) => visibleArea(b) - visibleArea(a));
        name(candidates[0], 'project-' + part);
      }
    }
    name(document.querySelector('.site-header'), 'site-header');
    root.dataset.pageTransition = incoming ? 'entering' : 'leaving';
    const clearNames = () => {
      names.forEach(element => element.style.removeProperty('view-transition-name'));
    };
    const clean = () => {
      clearNames();
      delete root.dataset.pageTransition;
      if (active === transition) active = null;
    };
    // Outgoing documents may enter BFCache; never leave snapshot names behind.
    transition.ready.then(incoming ? clearNames : () => {}, () => {});
    transition.finished.then(clean, clean);
  };
  addEventListener('pageswap', event => {
    prepare(event.viewTransition, location.href, event.activation?.entry?.url, false);
  });
  addEventListener('pagereveal', event => {
    prepare(event.viewTransition, window.navigation?.activation?.from?.url, location.href, true);
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) active?.skipTransition();
  });
})();`;
