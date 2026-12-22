import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Starts a new page at its top, or at its anchor, and puts a page reached by the back button where it was left.
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map());
  const first = useRef(true);

  useEffect(() => {
    const store = positions.current;
    return () => store.set(key, window.scrollY);
  }, [key]);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const target = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    // An anchor typed into the address bar also arrives as POP, but the router never wrote its history entry.
    const typed = target && window.history.state === null;
    if (navigationType === 'POP' && !typed) {
      window.scrollTo({ top: positions.current.get(key) ?? 0, behavior: 'instant' });
      return;
    }
    if (target) {
      target.scrollIntoView({ block: 'start', behavior: 'instant' });
      // Without a tabindex a section cannot take focus, and Tab would carry on from the link just followed.
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      return;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    // Moves a screen reader into the new page; without it, focus stays on the link just followed.
    document.getElementById('main')?.focus({ preventScroll: true });
  }, [pathname, hash, key, navigationType]);

  return null;
}
