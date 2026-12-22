import { Check, Plus } from 'lucide-react';
import TapeStrip from '../../../components/tape/TapeStrip';
import { iconSize } from '../../../constants/icons/IconSizeConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

/** One service: what it covers, the jobs in it, and the tape that puts it on the list. */
export default function ServiceSection({ service: { slug, name, summary, jobs } }) {
  const { isPicked, toggle } = useJobList();
  const picked = isPicked(slug);
  const Icon = picked ? Check : Plus;
  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-name`}
      className="border-t border-ink-line py-10 lg:py-14"
    >
      <h2 id={`${slug}-name`} className="text-[clamp(2.25rem,5vw,4.25rem)] leading-none">
        {name}
      </h2>
      <p className="mt-4 max-w-[52ch] text-lg leading-relaxed">{summary}</p>
      <ul className="mt-7 grid gap-x-10 sm:grid-cols-2">
        {jobs.map((job) => (
          <li key={job} className="border-t border-ink-line py-3 text-ink">
            {job}
          </li>
        ))}
      </ul>
      <TapeStrip
        as="button"
        type="button"
        tilt={picked ? -2 : 0}
        aria-pressed={picked}
        aria-describedby={`${slug}-name`}
        onClick={() => toggle(slug)}
        className={`mt-7 min-h-control text-lg ${picked ? '' : 'before:bg-ink-line hover:before:bg-tape'}`}
      >
        <span className="flex items-center gap-2">
          <Icon size={iconSize.text} strokeWidth={2.5} aria-hidden="true" />
          {picked ? 'On your list' : 'Add to my list'}
        </span>
      </TapeStrip>
    </section>
  );
}
