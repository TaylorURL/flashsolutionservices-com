import { Link } from 'react-router-dom';
import ServiceScene from '../../../components/scenes/ServiceScene';
import { findService, servicePath } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

/** Two more services, each with its picture. */
export default function NextServices({ service }) {
  const { isPicked } = useJobList();
  return (
    <section aria-labelledby="next" className="section bg-panel">
      <div className="page">
        <h2 id="next" className="title">
          While you are at it
        </h2>
        <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-10">
          {service.related.map(findService).map(({ slug, name, fault }) => (
            <li key={slug}>
              <Link to={servicePath(slug)} className="group block text-ink">
                <ServiceScene
                  slug={slug}
                  fixed={isPicked(slug)}
                  decorative
                  className="picture aspect-[16/10]"
                />
                <span className="mt-4 block text-xl font-semibold leading-snug underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-150 group-hover:decoration-current lg:text-2xl">
                  {name}
                </span>
                <span className="mt-1 block text-ink-body">{fault}?</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
