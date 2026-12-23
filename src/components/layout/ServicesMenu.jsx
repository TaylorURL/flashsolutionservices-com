import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { servicePath, services } from '../../constants/services/ServiceConstants';

/** The Services button in the wide header, and the panel of all eight it opens. */
export default function ServicesMenu() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const close = () => setOpen(false);
    const onPress = (event) => !root.current.contains(event.target) && setOpen(false);
    const onKey = (event) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      button.current.focus();
    };
    document.addEventListener('pointerdown', onPress);
    document.addEventListener('keydown', onKey);
    // The menu outlives a page, so Back and Forward have to shut it.
    window.addEventListener('popstate', close);
    return () => {
      document.removeEventListener('pointerdown', onPress);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('popstate', close);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onBlur={(event) => {
        if (event.relatedTarget && !root.current.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls="services-menu"
        aria-current={pathname.startsWith('/services') ? 'true' : undefined}
        onClick={() => setOpen(!open)}
        className="bar-link gap-1"
      >
        Services
        <ChevronDown
          size={iconSize.text}
          aria-hidden="true"
          className={`transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
        />
      </button>
      <div
        id="services-menu"
        hidden={!open}
        className="absolute -left-48 top-full mt-3 w-[36rem] rounded border border-ink-line bg-white p-3 shadow-lift lg:left-1/2 lg:-translate-x-1/2"
      >
        <ul className="grid grid-cols-2 gap-1">
          {services.map((service) => (
            <li key={service.slug}>
              <Link
                to={servicePath(service.slug)}
                onClick={() => setOpen(false)}
                aria-current={pathname === servicePath(service.slug) ? 'page' : undefined}
                className="group flex h-full flex-col rounded px-3 py-2.5 transition-colors duration-150 hover:bg-panel aria-[current]:bg-panel"
              >
                <span className="font-medium text-ink">{service.name}</span>
                <span className="text-sm text-ink-body">{service.fault}</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to="/services"
          onClick={() => setOpen(false)}
          className="mt-2 flex min-h-control items-center border-t border-ink-line px-3 pt-2 font-semibold text-ink underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-current"
        >
          See every service
        </Link>
      </div>
    </div>
  );
}
