import { Link } from 'react-router-dom';
import PickButton from '../../../components/requests/PickButton';
import ServiceScene from '../../../components/scenes/ServiceScene';
import { bandLayouts } from '../../../constants/services/ServicePageConstants';
import { servicePath } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

function Words({ service: { slug, name, summary, jobs } }) {
  return (
    <>
      <h2 id={`${slug}-name`} className="title">
        {name}
      </h2>
      <p className="mt-3 max-w-[38ch] text-lg leading-relaxed">{summary}</p>
      <ul className="mt-5 max-w-[26rem] font-medium text-ink">
        {jobs.slice(0, 3).map((job) => (
          <li key={job} className="border-t border-ink-line py-2.5">
            {job}
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
        <PickButton slug={slug} describedBy={`${slug}-name`} />
        <Link to={servicePath(slug)} aria-describedby={`${slug}-name`} className="text-link">
          See the Whole Job
        </Link>
      </div>
    </>
  );
}

/**
 * One service, its scene on the left or the right. A wide scene fills the band, with the words on a panel in front of it. Picking the service repairs the scene.
 */
export default function ServiceBand({ service }) {
  const { slug } = service;
  const { side, focus, wide = false } = bandLayouts[slug];
  const fixed = useJobList().isPicked(slug);
  return (
    <section
      id={slug}
      aria-labelledby={`${slug}-name`}
      className={`band band-${side} ${wide ? 'band-wide' : ''}`}
    >
      <ServiceScene slug={slug} fixed={fixed} wide={wide} focus={focus} className="band-scene" />
      <div className="band-words">
        <div className="band-sheet">
          <Words service={service} />
        </div>
      </div>
    </section>
  );
}
