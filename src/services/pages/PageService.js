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

const RELOADED = 'page-reloaded-at';

/**
 * Fetches the whole page again when one of its scripts would not download. A browser keeps a failed
 * script failed for as long as the page is open, so trying the import again cannot recover it. One
 * reload a minute at most, so a script that is truly gone leaves the page as it is.
 */
export function reloadOnce() {
  try {
    const last = Number(sessionStorage.getItem(RELOADED));
    if (Date.now() - last < 60 * 1000) return;
    sessionStorage.setItem(RELOADED, String(Date.now()));
  } catch {
    // Without storage there is no way to tell a first reload from a loop.
    return;
  }
  window.location.reload();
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
