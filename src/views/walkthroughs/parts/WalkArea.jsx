import Ground from '../../../components/grounds/Ground';
import ServiceScene from '../../../components/scenes/ServiceScene';
import { useJobList } from '../../../hooks/requests/useJobList';
import GarageScene from './GarageScene';

/** One area of the house: its picture and the things to look for. A tick on what the picture shows repairs it. */
export default function WalkArea({ area: { slug, name, scene, paint, side, ground, checks } }) {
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
          <ServiceScene slug={scene} fixed={isTicked(scene)} decorative />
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
                <input
                  type="checkbox"
                  className="check-box"
                  checked={hasNote(text)}
                  onChange={() => toggleNote(text, service)}
                />
                <span>{text}</span>
              </label>
            ))}
          </div>
        </div>
        <Ground kind={ground} className="band-ground" />
      </div>
    </section>
  );
}
