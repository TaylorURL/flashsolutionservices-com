import Ground from '../../../components/grounds/Ground';
import TapeStrip from '../../../components/tape/TapeStrip';
import { wallOf } from '../../../constants/services/ServicePageConstants';
import SignSnapshot from './SignSnapshot';

const TILTS = [-1.5, 1.2, 0.8, -1];
const TAPE_TILTS = [-4, 3, -2, 5];

/** What a visitor sees at home when the work is due: a picture of one sign, and all four on notes taped up around it. */
export default function SignsSection({ service, layout }) {
  return (
    <section
      aria-labelledby="signs"
      className={`signs signs-${layout.signsAs} ${wallOf(layout, 'signs')} text-ink`}
    >
      <div className="page signs-wall">
        <h2 id="signs" className="signs-title">
          {layout.titles.signs}
        </h2>
        <SignSnapshot slug={service.slug} />
        <ul className="signs-notes">
          {service.signs.map((sign, index) => (
            <li key={sign} className="signs-note" style={{ '--turn': `${TILTS[index]}deg` }}>
              <TapeStrip aria-hidden="true" tilt={TAPE_TILTS[index]} className="signs-tape" />
              {sign}
            </li>
          ))}
        </ul>
      </div>
      <Ground kind={layout.ground} />
    </section>
  );
}
