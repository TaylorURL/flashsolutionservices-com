import { useState } from 'react';
import { Link } from 'react-router-dom';
import ServiceScene from '../../../components/scenes/ServiceScene';
import { servicePath, services } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';
import FloorTools from './FloorTools';
import RequestList from './RequestList';
import WallShelf from './WallShelf';

// How each picture hangs, in the order of the services: its place on the wall, its shape and its moulding.
const BESIDE_LIST = [
  { place: 'col-span-2 md:col-span-7', shape: 'aspect-[4/3]', moulding: 'var(--oak)' },
  { place: 'md:col-span-5 md:mt-24', shape: 'aspect-[4/5]', moulding: 'var(--trim)' },
  { place: 'md:col-span-5', shape: 'aspect-[4/5] md:aspect-square', moulding: 'var(--ink)' },
  { place: 'col-span-2 md:col-span-7 md:mt-14', shape: 'aspect-[4/3]', moulding: 'var(--rust)' },
];

const UNDER_LIST = [
  {
    place: 'md:col-span-7 lg:col-span-1',
    shape: 'aspect-[4/5] md:aspect-[4/3]',
    moulding: 'var(--trim)',
  },
  {
    place: 'md:col-span-5 lg:col-span-1 lg:mt-14',
    shape: 'aspect-[4/5]',
    moulding: 'var(--oak-dark)',
  },
  {
    place: 'col-span-2 md:col-span-7 lg:col-span-1',
    shape: 'aspect-[4/3]',
    moulding: 'var(--butter)',
  },
  {
    place: 'col-span-2 md:col-span-5 lg:col-span-1 lg:mt-8',
    shape: 'aspect-[4/3] md:aspect-[4/5]',
    moulding: 'var(--oak)',
  },
];

const besideList = services.slice(0, BESIDE_LIST.length);
const underList = services.slice(BESIDE_LIST.length);

function FramedService({ service, hanging }) {
  const { isPicked } = useJobList();
  const [near, setNear] = useState(false);
  const { slug, name, summary } = service;
  return (
    <li className={hanging.place}>
      <Link
        to={servicePath(slug)}
        className="group block text-ink"
        onPointerEnter={() => setNear(true)}
        onPointerLeave={() => setNear(false)}
        onFocus={() => setNear(true)}
        onBlur={() => setNear(false)}
      >
        <span className="home-frame" style={{ '--moulding': hanging.moulding }}>
          <span className={`home-frame-view block ${hanging.shape}`}>
            <ServiceScene slug={slug} fixed={near || isPicked(slug)} decorative />
          </span>
        </span>
        <h3 className="mt-5 text-[1.375rem] leading-[1.05] underline decoration-transparent decoration-[3px] underline-offset-[6px] transition-colors duration-150 group-hover:decoration-current sm:text-[1.75rem] xl:text-[2.125rem]">
          {name}
        </h3>
        <p className="mt-2 max-w-[38ch] max-sm:text-[0.9375rem] max-sm:leading-snug">{summary}</p>
      </Link>
    </li>
  );
}

/** The visitor's slip and the eight services, as pictures hung on one painted wall. */
export default function ServiceWall() {
  return (
    <section aria-labelledby="what-we-fix" className="border-t-2 border-ink bg-paint-clay">
      <div className="page">
        <div className="grid gap-x-[5vw] lg:grid-cols-[minmax(20rem,25rem)_1fr]">
          <div className="flex flex-col">
            <div className="grow">
              <RequestList />
            </div>
            <WallShelf className="mt-16 max-lg:hidden" />
          </div>
          <div className="pt-16 lg:pt-24">
            <h2 id="what-we-fix" className="text-[clamp(2.75rem,6vw,5rem)] leading-[0.95]">
              What we fix
            </h2>
            <ul className="mt-12 grid grid-cols-2 items-start gap-x-5 gap-y-14 md:grid-cols-12 md:gap-x-10 lg:mt-16">
              {besideList.map((service, index) => (
                <FramedService key={service.slug} service={service} hanging={BESIDE_LIST[index]} />
              ))}
            </ul>
          </div>
        </div>
        <ul className="mt-14 grid grid-cols-2 items-start gap-x-5 gap-y-14 md:grid-cols-12 md:gap-x-10 lg:mt-24 lg:grid-cols-[7fr_5fr_7fr_5fr]">
          {underList.map((service, index) => (
            <FramedService key={service.slug} service={service} hanging={UNDER_LIST[index]} />
          ))}
        </ul>
        <FloorTools className="home-standing mt-14 lg:mt-10" />
      </div>
      <div className="home-floor" />
    </section>
  );
}
