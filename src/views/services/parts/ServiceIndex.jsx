import { Link } from 'react-router-dom';
import { services } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

/** The service names beside the page on wide screens, with a piece of tape on each one picked. */
export default function ServiceIndex() {
  const { isPicked } = useJobList();
  return (
    <nav
      aria-label="Services on this page"
      className="hidden self-start lg:sticky lg:top-[calc(var(--header-height)+2.5rem)] lg:block"
    >
      <ul>
        {services.map(({ slug, name }) => (
          <li key={slug}>
            <Link
              to={`#${slug}`}
              className="flex min-h-control items-center gap-3 text-ink-body hover:text-ink hover:underline"
            >
              <span
                aria-hidden="true"
                className={`h-3 w-6 shrink-0 -rotate-6 ${isPicked(slug) ? 'bg-tape' : 'border border-ink-line'}`}
              />
              <span className={isPicked(slug) ? 'font-semibold text-ink' : undefined}>
                {name}
                {isPicked(slug) && <span className="sr-only">, on your list</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
