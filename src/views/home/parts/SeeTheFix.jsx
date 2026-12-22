import { useState } from 'react';
import { Link } from 'react-router-dom';
import RevealScene from '../../../components/scenes/RevealScene';
import { findService, servicePath } from '../../../constants/services/ServiceConstants';

const FIXES = [
  { slug: 'walls', tab: 'Drywall' },
  { slug: 'gutters', tab: 'Gutter' },
  { slug: 'cabinets', tab: 'Cabinet' },
];

/** One repair at a time, edge to edge, wiped from broken to fixed. */
export default function SeeTheFix() {
  const [shown, setShown] = useState(FIXES[0].slug);
  return (
    <section aria-labelledby="see-the-fix" className="bg-paint-sage text-ink">
      <div className="page flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pb-8 pt-14 lg:pb-10 lg:pt-20">
        <div>
          <h2 id="see-the-fix" className="text-[clamp(2.75rem,6vw,5rem)] leading-[0.95]">
            See the fix
          </h2>
          <p className="mt-4 text-lg">Drag the handle across to fix it.</p>
        </div>
        <div role="group" aria-label="Choose a repair" className="flex gap-2 sm:gap-4">
          {FIXES.map(({ slug, tab }) => (
            <button
              key={slug}
              type="button"
              aria-pressed={shown === slug}
              onClick={() => setShown(slug)}
              className="min-h-[3.25rem] px-1 text-lg font-semibold"
            >
              <span className={shown === slug ? 'tape' : 'inline-block px-4 py-1.5'}>{tab}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="home-reveal border-y-2 border-ink">
        <RevealScene
          key={shown}
          slug={shown}
          wide
          // A wide scene is drawn 1280 by 600, so at this shape none of it is cut.
          className="mx-auto aspect-[4/3] w-full max-w-[120rem] md:aspect-[32/15]"
        />
      </div>
      <p className="page py-5 text-lg">
        <Link
          to={servicePath(shown)}
          className="inline-flex min-h-control items-center font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
        >
          More about {findService(shown).name.toLowerCase()}
        </Link>
      </p>
    </section>
  );
}
