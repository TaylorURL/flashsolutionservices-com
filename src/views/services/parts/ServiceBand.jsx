import { Link } from 'react-router-dom';
import Ground from '../../../components/grounds/Ground';
import PickTape from '../../../components/requests/PickTape';
import ServiceScene from '../../../components/scenes/ServiceScene';
import { bandLayouts, horizonOf } from '../../../constants/services/ServicePageConstants';
import { servicePath } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

function Words({ service: { slug, name, summary, jobs } }) {
  return (
    <>
      <h2 id={`${slug}-name`} className="text-[clamp(2.5rem,4.6vw,4.75rem)] leading-[0.95]">
        {name}
      </h2>
      <p className="mt-4 max-w-[34ch] text-xl leading-snug">{summary}</p>
      <ul className="mt-5 max-w-[26rem] text-lg font-semibold">
        {jobs.slice(0, 3).map((job) => (
          <li key={job} className="border-t border-ink-line py-2.5">
            {job}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-x-7 gap-y-3">
        <PickTape slug={slug} describedBy={`${slug}-name`} />
        <Link
          to={servicePath(slug)}
          aria-describedby={`${slug}-name`}
          className="inline-flex min-h-control items-center font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
        >
          See the whole job
        </Link>
      </div>
    </>
  );
}

/**
 * One service as a room, its scene on the left or the right. A wide scene fills the band, with the words on a sheet
 * of paper in front of it. Picking the service repairs the scene.
 */
export default function ServiceBand({ service }) {
  const { slug, paint } = service;
  const { side, focus, wide = false, ground } = bandLayouts[slug];
  const fixed = useJobList().isPicked(slug);
  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-name`}
      className={`band band-${side} ${wide ? 'band-wide' : ''} paint-${paint} text-ink`}
    >
      <ServiceScene slug={slug} fixed={fixed} wide={wide} focus={focus} className="band-scene" />
      <div className="band-words">
        <div className="band-sheet">
          <Words service={service} />
        </div>
        {!wide && <Ground kind={ground} horizon={horizonOf(slug)} className="band-ground" />}
      </div>
    </section>
  );
}
