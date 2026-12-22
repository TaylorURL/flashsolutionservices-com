import CheckBox from '../../../components/forms/CheckBox';
import Ground from '../../../components/grounds/Ground';
import ServiceScene from '../../../components/scenes/ServiceScene';
import { horizonOf } from '../../../constants/services/ServicePageConstants';
import { useJobList } from '../../../hooks/requests/useJobList';
import GarageScene from './GarageScene';
import WalkSlip from './WalkSlip';

/** One area of the house: its picture and the things to look for. A tick on what the picture shows repairs
 * it. The slip lies here while `isLatest`. */
export default function WalkArea({ area, isLatest }) {
  const { slug, name, scene, focus, paint, side, ground, checks } = area;
  const { hasNote, toggleNote } = useJobList();
  const isTicked = (service) =>
    checks.some((check) => check.service === service && hasNote(check.text));
  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-name`}
      className={`walk walk-${side} paint-${paint}`}
    >
      <div className="walk-scene">
        {scene === 'garage' ? (
          <GarageScene fixed={isTicked('mounting')} />
        ) : (
          <ServiceScene
            slug={scene}
            fixed={isTicked(scene)}
            wide={side === 'above'}
            focus={focus}
            decorative
          />
        )}
      </div>
      <div className="walk-words text-ink">
        <div className="walk-text">
          <h2 id={`${slug}-name`} className="text-[clamp(2.75rem,5.4vw,5.25rem)] leading-[0.95]">
            {name}
          </h2>
          <div role="group" aria-labelledby={`${slug}-name`} className="walk-checks">
            {checks.map(({ text, service }) => (
              <label key={text} className="walk-check">
                <CheckBox checked={hasNote(text)} onChange={() => toggleNote(text, service)} />
                <span>{text}</span>
              </label>
            ))}
          </div>
        </div>
        <Ground kind={ground} horizon={horizonOf(scene)} className="band-ground" />
        {isLatest && <WalkSlip />}
      </div>
    </section>
  );
}
