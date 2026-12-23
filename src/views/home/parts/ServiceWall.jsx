import { useState } from 'react';
import { Link } from 'react-router-dom';
import ServiceScene from '../../../components/scenes/ServiceScene';
import { servicePath, services } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';
import RequestList from './RequestList';

function ServiceCard({ service: { slug, name, summary } }) {
  const { isPicked } = useJobList();
  const [near, setNear] = useState(false);
  return (
    <li>
      <Link
        to={servicePath(slug)}
        className="group block text-ink"
        onPointerEnter={() => setNear(true)}
        onPointerLeave={() => setNear(false)}
        onFocus={() => setNear(true)}
        onBlur={() => setNear(false)}
      >
        <span className="picture block aspect-[4/3]">
          <ServiceScene slug={slug} fixed={near || isPicked(slug)} decorative />
        </span>
        <h3 className="mt-4 text-lg leading-snug underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-150 group-hover:decoration-current sm:text-xl">
          {name}
        </h3>
        <p className="mt-1.5 max-w-[38ch] text-ink-body max-sm:text-[0.9375rem] max-sm:leading-snug">
          {summary}
        </p>
      </Link>
    </li>
  );
}

/** The visitor's list beside the eight services. A picture shows the repair done while its card is pointed at. */
export default function ServiceWall() {
  return (
    <section aria-labelledby="what-we-fix" className="section">
      <div className="page grid gap-x-[5vw] gap-y-14 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,22rem)]">
        <div className="max-lg:order-last">
          <h2 id="what-we-fix" className="title">
            What we fix
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-10 lg:mt-12 lg:gap-x-8 lg:gap-y-14">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </ul>
        </div>
        <RequestList />
      </div>
    </section>
  );
}
