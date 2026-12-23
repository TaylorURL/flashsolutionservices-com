import { useState } from 'react';
import { Link } from 'react-router-dom';
import RevealScene from '../../../components/scenes/RevealScene';
import { findService, servicePath } from '../../../constants/services/ServiceConstants';

const FIXES = [
  { slug: 'walls', tab: 'Drywall' },
  { slug: 'gutters', tab: 'Gutter' },
  { slug: 'cabinets', tab: 'Cabinet' },
];

/** One repair at a time, wiped from broken to fixed. */
export default function SeeTheFix() {
  const [shown, setShown] = useState(FIXES[0].slug);
  return (
    <section aria-labelledby="see-the-fix" className="section bg-panel">
      <div className="page">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
          <div>
            <h2 id="see-the-fix" className="title">
              Before and after
            </h2>
            <p className="mt-3 text-lg">Drag the handle to compare.</p>
          </div>
          <div role="group" aria-label="Choose a repair" className="flex gap-6">
            {FIXES.map(({ slug, tab }) => (
              <button
                key={slug}
                type="button"
                aria-pressed={shown === slug}
                onClick={() => setShown(slug)}
                className="tab"
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
        <RevealScene
          key={shown}
          slug={shown}
          wide
          className="picture mt-8 aspect-[4/3] w-full md:aspect-[2/1] md:max-h-[calc(100svh-14rem)]"
        />
        <p className="mt-4">
          <Link to={servicePath(shown)} className="text-link">
            More About {findService(shown).name}
          </Link>
        </p>
      </div>
    </section>
  );
}
