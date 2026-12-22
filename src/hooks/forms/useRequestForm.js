import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { buildRequest } from '../../services/requests/RequestEmailService';
import { useJobList } from '../requests/useJobList';

// In the order the form shows them, so the first mistake is the first one down the page.
const fields = ['details', 'name', 'phone', 'email', 'address', 'days'];

const neverChanges = () => () => {};
const inBrowser = () => true;
const inBuiltPage = () => false;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const nothingTyped = Object.fromEntries(fields.map((field) => [field, '']));

function read(form) {
  const data = new FormData(form);
  return {
    jobs: data.getAll('jobs'),
    ...Object.fromEntries(fields.map((field) => [field, data.get(field) ?? ''])),
  };
}

function check(values) {
  const errors = {};
  if (!values.jobs.length && !values.details.trim()) {
    errors.details = 'Check off a job above, or write what needs fixing here.';
  }
  if (!values.name.trim()) errors.name = 'Add your name.';
  if (!values.phone.trim() && !values.email.trim()) {
    errors.phone = 'Add a phone number or an email.';
  }
  if (values.email.trim() && !EMAIL.test(values.email.trim())) {
    errors.email = 'Write the email like name@example.com.';
  }
  if (!values.address.trim()) errors.address = 'Add the address or the city of the job.';
  return errors;
}

/**
 * The request form's messages, the `draft` of what is filled in so far, and the written request once every field
 * checks out.
 * The fields keep their own values, so what is typed before the script loads is still there after.
 */
export function useRequestForm() {
  const form = useRef(null);
  // Until the script runs, the browser would send the form itself and put the visitor's details in the address.
  const ready = useSyncExternalStore(neverChanges, inBrowser, inBuiltPage);
  const { isPicked, picked, toggle, notes, getDraft, keepDraft } = useJobList();
  const notesWritten = useRef(false);
  const [typed, setTyped] = useState(nothingTyped);
  const [earlyTicks, setEarlyTicks] = useState([]);
  const [errors, setErrors] = useState({});
  const [request, setRequest] = useState(null);

  const keep = (values) => {
    setTyped(values);
    keepDraft({ typed: values });
  };

  // Boxes ticked before the script loaded join the saved list. Two steps, because the saved
  // list is only read once this first effect has run.
  useEffect(() => {
    const { typed: kept } = getDraft();
    const { elements } = form.current;
    fields.forEach((field) => {
      elements[field].value ||= kept[field] ?? '';
    });
    const early = read(form.current);
    setEarlyTicks(early.jobs);
    keep(early);
    // Runs once: from then on the fields are the visitor's.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    earlyTicks.filter((slug) => !isPicked(slug)).forEach(toggle);
    // Runs once per set of early ticks: a box unticked later must stay unticked.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [earlyTicks]);

  // The ticked notes go into the text box once. A line the visitor took out stays out, and a note unticked since the
  // last look at the form comes out.
  useEffect(() => {
    const written = getDraft().notes;
    if (notesWritten.current || (!notes.length && !written.length)) return;
    notesWritten.current = true;
    const { details } = form.current.elements;
    const lines = details.value
      .split('\n')
      .filter((line) => !written.includes(line.trim()) || notes.includes(line.trim()));
    // The browser can put back what was in the box, notes included.
    const present = [...written, ...lines.map((line) => line.trim())];
    const missing = notes.filter((note) => !present.includes(note));
    details.value = [...missing, lines.join('\n')].filter(Boolean).join('\n');
    keepDraft({ notes });
    keep(read(form.current));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notes]);

  const change = (event) => {
    // A written request no longer matches the form once a field changes.
    setRequest(null);
    keep(read(event.currentTarget));
    // Messages already showing clear as they are fixed; new ones wait for the next submit.
    if (!Object.keys(errors).length) return;
    const current = check(read(event.currentTarget));
    setErrors(Object.fromEntries(Object.entries(current).filter(([field]) => errors[field])));
  };

  const submit = (event) => {
    event.preventDefault();
    const values = read(event.currentTarget);
    const found = check(values);
    setErrors(found);
    const first = fields.find((field) => found[field]);
    if (first) {
      setRequest(null);
      event.currentTarget.elements[first].focus();
      return;
    }
    const written = buildRequest(values);
    setRequest(written);
    if (written.mailto) window.location.href = written.mailto;
  };

  // The ticked jobs come from the list, which the boxes only mirror.
  const draft = { ...typed, jobs: picked };
  return { form, errors, draft, request, ready, change, submit };
}
