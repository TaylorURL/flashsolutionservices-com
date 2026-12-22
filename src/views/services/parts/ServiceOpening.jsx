import { Link } from 'react-router-dom';
import Ground from '../../../components/grounds/Ground';
import RequestLink from '../../../components/layout/RequestLink';
import PickTape from '../../../components/requests/PickTape';
import RevealScene from '../../../components/scenes/RevealScene';
import { horizonOf } from '../../../constants/services/ServicePageConstants';

/** The first screen of a service: its name beside, or over, the repair before and after. */
export default function ServiceOpening({ service, layout }) {
  const { slug, name, summary } = service;
  return (
    <section
      className={`opening opening-${layout.opening} paint-${layout.paints.opening ?? service.paint} text-ink`}
    >
      <div className="opening-words">
        <div className="opening-text">
          <div>
            <nav aria-label="Breadcrumb" className="font-semibold">
              <ol className="flex flex-wrap items-center gap-x-2.5">
                <li>
                  <Link
                    to="/services"
                    className="inline-flex min-h-control items-center underline decoration-2 underline-offset-4 hover:decoration-4"
                  >
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{name}</li>
              </ol>
            </nav>
            <h1 id="service-name" className="opening-name">
              {name}
            </h1>
          </div>
          <div>
            <p className="max-w-[30ch] text-[1.375rem] leading-snug lg:text-2xl lg:leading-snug">
              {summary}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-4 sm:gap-x-4">
              <PickTape slug={slug} describedBy="service-name" />
              <RequestLink />
            </div>
          </div>
        </div>
        {layout.opening !== 'under' && (
          <Ground kind={layout.ground} horizon={horizonOf(slug)} className="band-ground" />
        )}
      </div>
      <RevealScene slug={slug} wide focus={layout.focus} className="opening-scene" />
    </section>
  );
}
