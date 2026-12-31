import { services } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';
import ServiceScene from '../../../components/scenes/ServiceScene';
import CheckBox from '../../../components/forms/CheckBox';

/** Every service as a checkbox with its picture, sharing one list with the rest of the site. */
export default function JobChoices() {
  const { isPicked, toggle } = useJobList();
  return (
    <fieldset className="min-w-0">
      <legend className="text-2xl font-semibold leading-tight tracking-tight text-ink">
        Which jobs do you need?
      </legend>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:gap-4">
        {services.map(({ slug, name }) => (
          <label key={slug} className="job-choice">
            <ServiceScene slug={slug} fixed={isPicked(slug)} decorative className="aspect-[4/3]" />
            <span className="job-choice-name">
              <CheckBox
                name="jobs"
                value={slug}
                checked={isPicked(slug)}
                onChange={() => toggle(slug)}
              />
              {name}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
