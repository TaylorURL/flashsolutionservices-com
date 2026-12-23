import { Link, useLocation } from 'react-router-dom';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { navLinks } from '../../constants/routes/RouteConstants';
import { servicePath, services } from '../../constants/services/ServiceConstants';
import DuskStreet from '../houses/DuskStreet';
import RequestLink from './RequestLink';
import Wordmark from './Wordmark';

const pages = [...navLinks, { to: '/privacy', label: 'Privacy' }];

const link =
  'inline-flex min-h-control items-center underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors duration-150 hover:text-white hover:decoration-current';

/** Closes every page: an invitation to send a list over a street at dusk, then the page links. `children` is the credit line. */
export default function Footer({ children }) {
  const { pathname } = useLocation();
  // These two end in an invitation of their own.
  const invites = !/^\/(contact|walkthrough)\/?$/.test(pathname);
  // Every other page has the lion somewhere of its own.
  const lion = /^\/privacy\/?$/.test(pathname);

  return (
    <footer className="on-dark bg-ink">
      <div className="dusk-sky">
        {invites && (
          <div className="page relative z-10 flex flex-col items-start gap-8 pt-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pt-24">
            <h2 className="max-w-[11ch] text-[clamp(3rem,9vw,8rem)] leading-[0.92]">
              What needs fixing at your place?
            </h2>
            <RequestLink className="!min-h-[4rem] !px-8 !text-lg lg:mb-3" />
          </div>
        )}
        <DuskStreet lion={lion} />
      </div>
      <div className="page grid gap-x-16 gap-y-8 py-10 lg:grid-cols-[1fr_auto_auto] lg:py-14">
        <div>
          <Link to="/" className="inline-block text-white">
            <Wordmark className="text-[1.875rem]" />
          </Link>
          {(company.phone || company.email) && (
            <address className="mt-4 flex flex-col items-start not-italic">
              {company.phone && (
                <a href={phoneHref} className={`${link} tabular-nums`}>
                  {company.phone}
                </a>
              )}
              {company.email && (
                <a href={`mailto:${company.email}`} className={link}>
                  {company.email}
                </a>
              )}
            </address>
          )}
        </div>
        <nav aria-label="Services">
          <ul className="grid gap-x-4 min-[360px]:grid-cols-2 max-sm:text-[0.9375rem] sm:gap-x-12">
            {services.map((service) => (
              <li key={service.slug}>
                <Link to={servicePath(service.slug)} className={link}>
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-8 lg:flex-col">
            {pages.map((page) => (
              <li key={page.to}>
                <Link to={page.to} className={`${link} font-semibold text-white`}>
                  {page.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      {children}
    </footer>
  );
}
