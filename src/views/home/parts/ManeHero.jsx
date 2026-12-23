import { Check } from 'lucide-react';
import LionFace from '../../../components/figures/LionFace';
import RequestLink from '../../../components/layout/RequestLink';
import { iconSize } from '../../../constants/icons/IconSizeConstants';
import { findService } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

// The services down each side of the mane, top to bottom.
const SIDES = {
  left: ['gutters', 'walls', 'doors', 'fences'],
  right: ['assembly', 'mounting', 'cabinets', 'caulk'],
};

function Label({ slug, side }) {
  const { isPicked, toggle } = useJobList();
  const picked = isPicked(slug);
  return (
    <li className={`mane-spoke mane-${side}`}>
      <button
        type="button"
        aria-pressed={picked}
        onClick={() => toggle(slug)}
        className="mane-strip"
      >
        {picked && <Check size={iconSize.text} aria-hidden="true" className="shrink-0" />}
        {findService(slug).fault}
      </button>
    </li>
  );
}

/** The first screen: a lion's face with a label at each part of its mane, one for each thing to fix. */
export default function ManeHero() {
  return (
    <section className="mane-hero on-dark bg-ink">
      <div className="page mane-page">
        <div className="mane-words">
          <h1 className="text-[clamp(2.5rem,11cqw,3.5rem)] leading-[1.02] lg:text-[clamp(2.75rem,4.4vw,4.5rem)]">
            The repairs your home has been waiting on.
          </h1>
          <p className="mt-5 max-w-[38ch] text-[1.0625rem] leading-relaxed lg:text-lg lg:leading-relaxed">
            Flash Solution Services is a handyman company for the small jobs around the house.
            Choose what needs attention, then send your list.
          </p>
          <RequestLink className="mt-8 max-lg:hidden" />
        </div>
        <div className="mane-stage" role="group" aria-label="What needs fixing">
          <svg className="mane-face" viewBox="-50 -51 100 102" aria-hidden="true">
            <LionFace />
          </svg>
          <ul className="mane-list">
            {Object.entries(SIDES).map(([side, slugs]) =>
              slugs.map((slug) => <Label key={slug} slug={slug} side={side} />)
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
