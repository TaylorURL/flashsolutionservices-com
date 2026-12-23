import { Check } from 'lucide-react';
import { iconSize } from '../../../constants/icons/IconSizeConstants';

/** Every job in the service. */
export default function JobsSection({ service: { jobs }, layout: { titles } }) {
  return (
    <section aria-labelledby="jobs" className="section bg-panel">
      <div className="page grid gap-x-[6vw] gap-y-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <h2 id="jobs" className="title max-w-[14ch]">
          {titles.jobs}
        </h2>
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {jobs.map((job) => (
            <li
              key={job}
              className="flex gap-3 border-t border-ink-line py-5 text-lg font-medium leading-snug text-ink"
            >
              <Check
                size={iconSize.large}
                aria-hidden="true"
                className="shrink-0 text-accent-deep"
              />
              {job}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
