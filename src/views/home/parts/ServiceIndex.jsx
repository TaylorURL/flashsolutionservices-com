import { Link } from 'react-router-dom';
import { services } from '../../../constants/services/ServiceConstants';

export default function ServiceIndex() {
  return (
    <section aria-labelledby="what-we-fix" className="section">
      <h2 id="what-we-fix" className="text-[clamp(2.75rem,6vw,5rem)] leading-[0.95]">
        What we fix
      </h2>
      <ul className="mt-8 grid gap-x-12 sm:grid-cols-2 lg:mt-12">
        {services.map((service) => (
          <li key={service.slug} className="border-t border-ink-line">
            <Link to={`/services#${service.slug}`} className="group block py-6 lg:py-7">
              <h3 className="text-[1.75rem] leading-[1.05] underline decoration-transparent decoration-[3px] underline-offset-[6px] transition-colors duration-150 group-hover:decoration-current xl:text-[2.125rem]">
                {service.name}
              </h3>
              <p className="mt-2 max-w-[38ch]">{service.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
