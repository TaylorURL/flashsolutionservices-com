import { services } from '../../constants/services/ServiceConstants';
import { useJobList } from '../../hooks/requests/useJobList';

/** Every service as a checkbox, sharing one list with the rest of the site. */
export default function JobChoices() {
  const { isPicked, toggle } = useJobList();
  return (
    <fieldset className="min-w-0">
      <legend className="font-semibold text-ink">Which jobs do you need?</legend>
      <div className="mt-2 grid border-t border-ink-line sm:grid-cols-2 sm:gap-x-8">
        {services.map(({ slug, name }) => (
          <label
            key={slug}
            className="flex min-h-[3.25rem] cursor-pointer items-center gap-4 border-b border-ink-line py-2 text-lg text-ink"
          >
            <input
              type="checkbox"
              name="jobs"
              value={slug}
              checked={isPicked(slug)}
              onChange={() => toggle(slug)}
              className="h-6 w-6 shrink-0 cursor-pointer accent-tape-deep"
            />
            {name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
