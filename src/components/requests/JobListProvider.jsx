import { useMemo, useSyncExternalStore } from 'react';
import { services } from '../../constants/services/ServiceConstants';
import { JobListContext } from '../../context/requests/JobListContext';

const STORAGE_KEY = 'picked-jobs';
const NONE = [];
const listeners = new Set();
let current = null;

function readStored() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    if (!Array.isArray(stored)) return NONE;
    return services.map((service) => service.slug).filter((slug) => stored.includes(slug));
  } catch {
    return NONE;
  }
}

function getPicked() {
  current ??= readStored();
  return current;
}

// The server and the first paint have no list, so the built markup matches in every browser.
const getFirstPicked = () => NONE;

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function save(next) {
  current = next;
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage can be blocked; the list then lasts until the page is reloaded.
  }
  listeners.forEach((listener) => listener());
}

function toggle(slug) {
  const picked = getPicked();
  save(picked.includes(slug) ? picked.filter((item) => item !== slug) : [...picked, slug]);
}

const clear = () => save(NONE);

/** Holds the picked services for the whole app, and keeps them for as long as the tab is open. */
export default function JobListProvider({ children }) {
  const picked = useSyncExternalStore(subscribe, getPicked, getFirstPicked);
  const value = useMemo(
    () => ({ picked, isPicked: (slug) => picked.includes(slug), toggle, clear }),
    [picked]
  );
  return <JobListContext value={value}>{children}</JobListContext>;
}
