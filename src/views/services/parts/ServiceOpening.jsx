import { Link } from 'react-router-dom';
import RequestLink from '../../../components/layout/RequestLink';
import PickButton from '../../../components/requests/PickButton';
import RevealScene from '../../../components/scenes/RevealScene';

/** The first screen of a service: its name beside, or over, the repair before and after. */
export default function ServiceOpening({ service, layout }) {
  const { slug, name, summary } = service;
  return (
    <section className={`opening opening-${layout.opening} bg-panel`}>
      <div className="opening-words">
        <div className="opening-text">
          <div>
            <nav aria-label="Breadcrumb" className="text-[0.9375rem] font-medium text-ink">
              <ol className="flex flex-wrap items-center gap-x-2.5">
                <li>
                  <Link
                    to="/services"
                    className="inline-flex min-h-control items-center underline decoration-1 underline-offset-4 hover:decoration-2"
                  >
                    Services
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{name}</li>
              </ol>
            </nav>
            <h1 id="service-name" className="headline mt-3">
              {name}
            </h1>
          </div>
          <div>
            <p className="max-w-[34ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
              {summary}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 max-sm:gap-2 max-sm:[&>*]:px-4">
              <PickButton slug={slug} describedBy="service-name" />
              <RequestLink />
            </div>
          </div>
        </div>
      </div>
      <RevealScene slug={slug} wide focus={layout.focus} className="opening-scene" />
    </section>
  );
}
