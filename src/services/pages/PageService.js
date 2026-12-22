import { matchPath } from 'react-router-dom';

const loaders = import.meta.glob('../../views/*/*View.jsx');

const page = (path, view) => ({
  path,
  file: `src/views/${view}.jsx`,
  load: loaders[`../../views/${view}.jsx`],
  View: null,
  arriving: null,
});

/** Every page with its own script, so a visitor downloads only the ones they open. */
export const pages = [
  page('/', 'home/HomeView'),
  page('/services', 'services/ServicesView'),
  page('/services/:slug', 'services/ServiceView'),
  page('/walkthrough', 'walkthroughs/WalkthroughView'),
  page('/contact', 'requests/ContactView'),
  page('/privacy', 'legal/PrivacyView'),
  page('*', 'errors/NotFoundView'),
];

export const findPage = (pathname) => pages.find(({ path }) => matchPath(path, pathname));

/** Downloads a page's script once and keeps its view. A failed download can be tried again. */
export function loadPage(target) {
  target.arriving ??= target.load().then(
    (module) => {
      target.View = module.default;
    },
    (error) => {
      target.arriving = null;
      throw error;
    }
  );
  return target.arriving;
}

/** Starts the download of the page a link leads to as soon as the link is pointed at or focused. */
export function prefetchLinks() {
  const prefetch = ({ target }) => {
    const link = target.closest?.('a[href]');
    if (!link || link.origin !== window.location.origin) return;
    // The click itself downloads the page again and deals with a failure.
    loadPage(findPage(link.pathname)).catch(() => {});
  };
  document.addEventListener('pointerover', prefetch, { passive: true });
  document.addEventListener('focusin', prefetch);
}
