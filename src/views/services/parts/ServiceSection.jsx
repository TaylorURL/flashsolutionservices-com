import TapeStrip from '../../../components/tape/TapeStrip';
import { useJobList } from '../../../hooks/requests/useJobList';

/** One service: what it covers, the jobs in it, and the tape that puts it on the list. */
export default function ServiceSection({ service: { slug, name, summary, jobs } }) {
  const { isPicked, toggle } = useJobList();
  const picked = isPicked(slug);
  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-name`}
      className="scroll-mt-[var(--header-height)] border-t border-ink-line py-10 lg:py-14"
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
      <button
        type="button"
        aria-pressed={picked}
        aria-describedby={`${slug}-name`}
        onClick={() => toggle(slug)}
        className="mt-6 min-h-[2.75rem]"
      >
        <TapeStrip tilt={picked ? -2 : 0}>{picked ? 'On your list' : 'Add to my list'}</TapeStrip>
      </button>
    </section>
  );
}
