import { useMemo, useSyncExternalStore } from 'react';
import { services } from '../../constants/services/ServiceConstants';
import { JobListContext } from './JobListContext';

const STORAGE_KEY = 'job-list';
const EMPTY = { picked: [], notes: [] };
// What is typed on the request form, and the notes already written into it. Never stored: it goes with the page.
let draft = { typed: {}, notes: [] };
const listeners = new Set();
let current = null;

function readStored() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    const isService = (slug) => services.some((service) => service.slug === slug);
    const picked = stored.picked.filter(isService);
    const notes = stored.notes.filter(
      (note) => typeof note.text === 'string' && picked.includes(note.service)
    );
    return { picked, notes };
  } catch {
    return EMPTY;
  }
}

function getList() {
  current ??= readStored();
  return current;
}

// The server and the first paint have no list, so the built markup matches in every browser.
const getFirstList = () => EMPTY;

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

const without = (list, item) => list.filter((other) => other !== item);

function toggle(slug) {
  const { picked, notes } = getList();
  if (!picked.includes(slug)) save({ picked: [...picked, slug], notes });
  else {
    save({ picked: without(picked, slug), notes: notes.filter((note) => note.service !== slug) });
  }
}

/** `picks` marks the note that put its service on the list, so the last note of a service takes it off again. */
function toggleNote(text, service) {
  const { picked, notes } = getList();
  const note = notes.find((item) => item.text === text);
  if (!note) {
    const picks = !picked.includes(service);
    save({
      picked: picks ? [...picked, service] : picked,
      notes: [...notes, { text, service, picks }],
    });
    return;
  }
  const rest = without(notes, note);
  const heir = note.picks && rest.find((item) => item.service === note.service);
  save({
    picked: note.picks && !heir ? without(picked, note.service) : picked,
    notes: rest.map((item) => (item === heir ? { ...item, picks: true } : item)),
  });
}

const getDraft = () => draft;

/** Whether a reload would lose words from the request form. The picked jobs are stored, so they do not count. */
const hasDraftText = () =>
  Object.values(draft.typed).some((value) => typeof value === 'string' && value.trim());

function keepDraft(changes) {
  draft = { ...draft, ...changes };
}

/** Holds the visitor's list for the whole app, and keeps it for as long as the tab is open. */
export default function JobListProvider({ children }) {
  const list = useSyncExternalStore(subscribe, getList, getFirstList);
  const value = useMemo(() => {
    const notes = list.notes.map((note) => note.text);
    return {
      picked: list.picked,
      isPicked: (slug) => list.picked.includes(slug),
      toggle,
      notes,
      hasNote: (text) => notes.includes(text),
      toggleNote,
      getDraft,
      keepDraft,
      hasDraftText,
    };
  }, [list]);
  return <JobListContext value={value}>{children}</JobListContext>;
}
