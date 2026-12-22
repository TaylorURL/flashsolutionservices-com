import { useRef } from 'react';
import { X } from 'lucide-react';
import RequestLink from '../../../components/layout/RequestLink';
import { services } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

const nameOf = (slug) => services.find((service) => service.slug === slug).name;

/** The slip of paper under the house: every job picked so far, each with a way to take it off. */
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
      className="house-slip relative z-10 -mt-8 self-start bg-white px-6 pb-9 pt-6 sm:max-w-[25rem] lg:sticky lg:top-[calc(var(--header-height)+1.5rem)] lg:-mt-6"
    >
      <h2
        id="your-list"
        ref={heading}
        tabIndex={-1}
        className="text-[2rem] leading-none focus:outline-none"
      >
        Your list
      </h2>
      <p role="status" className="sr-only">
        {picked.length ? `On your list: ${picked.map(nameOf).join(', ')}.` : 'Your list is empty.'}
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
        <p className="mt-3 text-lg">Tap the tape on anything that needs fixing.</p>
      )}
      <RequestLink className="mt-6 w-full" />
    </section>
  );
}
