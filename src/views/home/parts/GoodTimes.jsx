import { useSyncExternalStore } from 'react';
import { ListHouse, MovingHouse, RentalHouse, SaleHouse, StreetSky } from './StreetHouses';

const TIMES = [
  {
    name: 'Moving in',
    text: 'The beds are in boxes, the TV is on the floor and one door never quite shuts.',
    front: <MovingHouse />,
  },
  {
    name: 'Getting ready to sell',
    text: 'Buyers see the scuffed wall, the loose gutter and the crooked cabinet first.',
    front: <SaleHouse />,
  },
  {
    name: 'Between tenants',
    text: 'The place is empty, so nail holes, worn caulk and a loose lock are easy to get to.',
    front: <RentalHouse />,
  },
  {
    name: 'The list that never gets shorter',
    text: 'Every job on it is small, and there is always another weekend.',
    front: <ListHouse />,
  },
];

const WIDE = '(min-width: 1024px)';

function onWidth(listener) {
  const wide = window.matchMedia(WIDE);
  wide.addEventListener('change', listener);
  return () => wide.removeEventListener('change', listener);
}

/** Four times small jobs pile up, as four neighbors on one street. */
export default function GoodTimes() {
  const wide = useSyncExternalStore(
    onWidth,
    () => window.matchMedia(WIDE).matches,
    () => false
  );
  return (
    <section aria-labelledby="good-times" className="bg-paint-sky text-ink">
      <div className="page flex items-end justify-between gap-10 pb-10 pt-14 lg:pb-14 lg:pt-20">
        <h2 id="good-times" className="text-[clamp(2.75rem,6vw,5rem)] leading-[0.95]">
          Good times to send a list
        </h2>
        <div className="w-full max-w-[36rem] max-md:hidden">
          <StreetSky />
        </div>
      </div>
      <ul
        className="home-street"
        // Scrolls sideways on anything narrower, so the keyboard has to be able to reach it.
        tabIndex={wide ? undefined : 0}
        aria-labelledby="good-times"
      >
        {TIMES.map(({ name, text, front }) => (
          <li key={name} className="flex flex-col">
            {front}
            <div className="home-pavement grow px-5 pb-10 pt-6 lg:px-[2vw] lg:pb-14">
              <h3 className="text-[1.625rem] leading-[1.05] xl:text-[2rem]">{name}</h3>
              <p className="mt-3 max-w-[34ch] text-lg leading-snug">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="home-road" />
    </section>
  );
}
