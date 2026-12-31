import { useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { navLinks } from '../../constants/routes/RouteConstants';
import { services } from '../../constants/services/ServiceConstants';
import { servicePath } from '../../utils/services/ServiceUtility';
import RequestLink from './RequestLink';
import ServicesMenu from './ServicesMenu';
import Wordmark from './Wordmark';

// Services has a menu of its own.
const pageLinks = navLinks.filter((link) => link.to !== '/services');

const iconButton =
  'inline-flex min-h-control min-w-control items-center justify-center rounded border border-ink-edge text-ink';

const barButton =
  '!min-h-control !px-4 max-[429px]:[&_.request-count]:hidden max-[389px]:!px-2 max-[389px]:!text-sm max-[339px]:!whitespace-normal max-[339px]:!px-1.5 max-[339px]:!text-[0.8125rem] max-[339px]:!leading-tight';

/** The bar at the top of every page. On phones its links open as a full screen over the page. */
export default function Header() {
  const menu = useRef(null);
  const { pathname } = useLocation();
  const close = () => menu.current?.close();

  // Covers the back button; a link in the menu closes it on the press.
  useEffect(() => menu.current?.close(), [pathname]);

  useEffect(() => {
    // An open menu is hidden on a wide window, and would leave the page behind it out of reach.
    const wide = window.matchMedia('(min-width: 768px)');
    const onWide = () => wide.matches && menu.current?.close();
    wide.addEventListener('change', onWide);
    return () => wide.removeEventListener('change', onWide);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-header border-b border-ink-line bg-wall">
      <div className="page flex h-full items-center justify-between gap-3">
        <Link to="/" className="shrink-0 text-ink">
          <Wordmark className="text-[1.375rem] sm:text-[1.625rem]" />
        </Link>

        <div className="flex items-center gap-2.5 md:gap-8">
          <nav aria-label="Main" className="hidden gap-8 md:flex">
            <ServicesMenu />
            {pageLinks.map((link) => (
              <NavLink key={link.to} to={link.to} className="bar-link">
                {link.label}
              </NavLink>
            ))}
          </nav>
          <RequestLink className={barButton} />
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label="Open the menu"
            onClick={() => menu.current?.showModal()}
            className={`${iconButton} md:hidden`}
          >
            <Menu size={iconSize.large} aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={menu}
        aria-label="Menu"
        className="phone-menu m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-wall text-ink md:hidden"
      >
        <div className="flex min-h-full flex-col">
          <div className="page flex h-header shrink-0 items-center justify-between border-b border-ink-line bg-wall">
            <Link to="/" onClick={close} className="text-ink">
              <Wordmark className="text-[1.375rem] sm:text-[1.625rem]" />
            </Link>
            <button
              type="button"
              aria-label="Close the menu"
              onClick={close}
              className={iconButton}
            >
              <X size={iconSize.large} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Phone menu" className="page pb-8 pt-4">
            <Link to="/services" onClick={close} className="menu-link">
              Services
            </Link>
            <ul className="mb-3 grid gap-x-4 border-b border-ink-line pb-4 justify-between min-[360px]:grid-cols-[auto_auto] sm:grid-cols-2">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={servicePath(service.slug)}
                    onClick={close}
                    className="flex min-h-control items-center text-[0.9375rem] max-[379px]:text-sm sm:text-lg"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
            {pageLinks.map((link) => (
              <Link key={link.to} to={link.to} onClick={close} className="menu-link">
                {link.label}
              </Link>
            ))}
            {company.phone && (
              <a href={phoneHref} className="menu-link tabular-nums">
                {company.phone}
              </a>
            )}
            <RequestLink onClick={close} className="mt-4 w-full" />
          </nav>
        </div>
      </dialog>
    </header>
  );
}
