import { use, useEffect } from 'react';
import { useJobList } from '../../hooks/requests/useJobList';
import { loadPage, reloadOnce } from '../../services/pages/PageService';
import UnopenedPage from './UnopenedPage';

const openings = new Map();
const untilReload = new Promise(() => {});

// The old scripts are gone after a release, so the page is fetched whole when one is missing.
// A reload would empty the request form, so it never happens by itself while the form holds text.
function open(page, hasDraftText) {
  if (!openings.has(page)) {
    openings.set(
      page,
      loadPage(page).catch(() => (!hasDraftText() && reloadOnce() ? untilReload : undefined))
    );
  }
  return openings.get(page);
}

/** One of `pages`. Until its script is here the router keeps the page before it on the screen. */
export default function Page({ page }) {
  const { hasDraftText } = useJobList();
  if (!page.View) use(open(page, hasDraftText));
  // Leaving forgets a failed download, so the next visit starts a new one.
  useEffect(() => () => openings.delete(page), [page]);
  const { View } = page;
  return View ? <View /> : <UnopenedPage />;
}
