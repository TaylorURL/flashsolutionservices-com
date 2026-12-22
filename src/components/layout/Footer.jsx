import { Link, useLocation } from 'react-router-dom';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { navLinks } from '../../constants/routes/RouteConstants';
import RequestLink from './RequestLink';
import Wordmark from './Wordmark';

const links = [...navLinks, { to: '/privacy', label: 'Privacy' }];

const link =
  'inline-flex min-h-control items-center underline decoration-transparent decoration-2 underline-offset-[6px] transition-colors duration-150 hover:text-white hover:decoration-current';

/** Closes every page: an invitation to send a list, then the page links. `children` is the credit line. */
export default function Footer({ children }) {
  // The contact page is the request itself, so it needs no invitation to one.
  const invites = !/^\/contact\/?$/.test(useLocation().pathname);

  return (
    <footer className="on-dark bg-ink">
      {invites && (
        <div className="page flex flex-col items-start gap-8 pb-14 pt-16 lg:flex-row lg:items-end lg:justify-between lg:gap-16 lg:pb-20 lg:pt-24">
          <h2 className="max-w-[11ch] text-[clamp(3rem,9vw,8rem)] leading-[0.92]">
            What needs fixing at your place?
          </h2>
          <RequestLink className="!min-h-[4rem] !px-8 !text-lg lg:mb-3" />
        </div>
      )}
      <div className="page">
        <div
          className={`flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between ${invites ? 'border-t border-ink-line' : ''}`}
        >
          <Link to="/" className="w-fit text-white">
            <Wordmark className="text-[1.625rem]" />
          </Link>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-8">
              {links.map((page) => (
                <li key={page.to}>
                  <Link to={page.to} className={link}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          {(company.phone || company.email) && (
            <address className="flex flex-wrap gap-x-8 not-italic">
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
      </div>
      {children}
    </footer>
  );
}
