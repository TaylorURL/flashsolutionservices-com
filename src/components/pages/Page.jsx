import { use } from 'react';
import { loadPage } from '../../services/pages/PageService';

const openings = new Map();

// The old scripts are gone after a release, so the page is fetched whole when one is missing.
function open(page) {
  if (!openings.has(page)) {
    openings.set(
      page,
      loadPage(page).catch(() => window.location.reload())
    );
  }
  return openings.get(page);
}

/** One of `pages`. Until its script is here the router keeps the page before it on the screen. */
export default function Page({ page }) {
  if (!page.View) use(open(page));
  const { View } = page;
  return View && <View />;
}
