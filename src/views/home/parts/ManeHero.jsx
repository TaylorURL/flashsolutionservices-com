import { Check } from 'lucide-react';
import LionFace from '../../../components/figures/LionFace';
import Skyline from '../../../components/houses/Skyline';
import RequestLink from '../../../components/layout/RequestLink';
import TapeStrip from '../../../components/tape/TapeStrip';
import { findService } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

// Down each side of the face, top to bottom: the service and the angle its strip hangs at.
const LEFT = [
  ['gutters', 44],
  ['walls', 15],
  ['doors', -14],
  ['fences', -43],
];
const RIGHT = [
  ['assembly', -44],
  ['mounting', -15],
  ['cabinets', 14],
  ['caulk', 43],
];
const TUFTS = Array.from({ length: 26 }, (_, index) => index * (360 / 26));

function Strip({ slug, angle, side, index }) {
  const { isPicked, toggle } = useJobList();
  const { fault } = findService(slug);
  const picked = isPicked(slug);
  return (
    <li className={`mane-spoke mane-${side}`} style={{ '--angle': `${angle}deg`, '--row': index }}>
      <TapeStrip
        as="button"
        type="button"
        tilt={0}
        aria-pressed={picked}
        onClick={() => toggle(slug)}
        className={`mane-strip mane-shade-${(index + (side === 'left' ? 0 : 1)) % 2}`}
      >
        {picked && <Check size={18} strokeWidth={3} aria-hidden="true" className="shrink-0" />}
        {fault}
      </TapeStrip>
    </li>
  );
}

/** The first screen: a lion whose mane is eight strips of tape, one for each thing to fix. */
export default function ManeHero() {
  return (
    <section className="mane-hero">
      <div className="mane-land" aria-hidden="true">
        <svg className="house-art" viewBox="0 0 480 150">
          <Skyline name="mane" />
        </svg>
      </div>
      <div className="page mane-page">
        <div className="mane-words">
          <h1 className="text-[clamp(3rem,13.5cqw,5.5rem)] leading-[0.9] tracking-[-0.04em] lg:text-[clamp(3.5rem,6vw,6.25rem)]">
            Pull a strip. <br />
            We’ll fix it.
          </h1>
          <p className="mt-5 max-w-[34ch] text-[1.0625rem] leading-snug lg:text-lg lg:leading-normal">
            Flash Solution Services does the small repairs around your home. Tap what needs fixing
            in the mane.
          </p>
          <RequestLink className="mt-6 max-lg:hidden" />
        </div>
        <div className="mane-stage" role="group" aria-label="What needs fixing">
          <svg className="house-art mane-face" viewBox="-100 -100 200 200" aria-hidden="true">
            <circle r="58" className="mane-tuft-dark bare" />
            {TUFTS.map((angle, index) => (
              <path
                key={angle}
                className={index % 2 ? 'mane-tuft-dark' : 'mane-tuft'}
                transform={`rotate(${angle})`}
                d={`M-13 -50L-9 ${index % 2 ? -88 : -97}L-3 ${index % 2 ? -82 : -90}L3 ${index % 2 ? -93 : -100}L13 -50Z`}
              />
            ))}
            <g transform="scale(1.9)">
              <LionFace line={1} mane={false} />
            </g>
          </svg>
          <ul className="mane-list">
            {LEFT.map(([slug, angle], index) => (
              <Strip key={slug} slug={slug} angle={angle} side="left" index={index} />
            ))}
            {RIGHT.map(([slug, angle], index) => (
              <Strip key={slug} slug={slug} angle={angle} side="right" index={index} />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
