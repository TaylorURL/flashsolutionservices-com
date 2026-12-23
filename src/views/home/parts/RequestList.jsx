import { useRef } from 'react';
import { X } from 'lucide-react';
import RequestLink from '../../../components/layout/RequestLink';
import { findService } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

const nameOf = (slug) => findService(slug).name;

/** Every job picked so far, each with a way to take it off. */
export default function RequestList() {
  const { picked, toggle } = useJobList();
  const heading = useRef(null);
  const remove = (slug) => {
    toggle(slug);
    // The pressed button leaves with its line, so the focus moves to the top of the list.
    heading.current.focus();
  };

  return (
    <section
      aria-labelledby="your-list"
      className="sheet self-start lg:sticky lg:top-[calc(var(--header-height)+2rem)]"
    >
      <h2
        id="your-list"
        ref={heading}
        tabIndex={-1}
        className="text-2xl leading-tight focus:outline-none"
      >
        Your list
      </h2>
      <p role="status" className="sr-only">
        {picked.length ? `On Your List: ${picked.map(nameOf).join(', ')}.` : 'Your list is empty.'}
      </p>
      {picked.length ? (
        <ul className="mt-4 border-t border-ink-line">
          {picked.map((slug) => (
            <li
              key={slug}
              className="flex items-center justify-between border-b border-ink-line font-semibold text-ink"
            >
              {nameOf(slug)}
              <button
                type="button"
                aria-label={`Remove ${nameOf(slug)}`}
                onClick={() => remove(slug)}
                className="-mr-3 inline-flex min-h-control min-w-control items-center justify-center text-ink-body transition-colors hover:text-ink"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2">Nothing on it yet. Choose anything that needs fixing.</p>
      )}
      <RequestLink className="mt-6 w-full" />
    </section>
  );
}
