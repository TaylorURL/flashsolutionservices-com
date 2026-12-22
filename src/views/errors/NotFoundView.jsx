import { Link } from 'react-router-dom';
import Cat from '../../components/figures/Cat';
import Ground from '../../components/grounds/Ground';
import Standing from '../../components/grounds/Standing';
import { Plant } from '../../components/scenes/Furnishings';
import TapeStrip from '../../components/tape/TapeStrip';
import { useSEO } from '../../hooks/seo/useSEO';

const metadata = {
  title: 'Page Not Found | Flash Solution Services',
  description: 'There is no page at this address. Start from the home page or the services page.',
  robots: 'noindex',
};

/** A page hanging from its last strip of tape, over the clean patch of wall where it was. */
function FallenPage() {
  return (
    <div aria-hidden="true" className="relative mx-auto w-full max-w-[19rem] lg:max-w-[33rem]">
      <svg viewBox="20 20 350 350" className="house-art">
        <path d="M140 30h210v270H140z" className="bare" fill="#fff" fillOpacity="0.4" />
        <g transform="rotate(26 150 42)">
          <path d="M146 38h210v270H146z" className="shade bare" />
          <path d="M140 30h210v270H140z" className="f-trim" />
          <text
            x="164"
            y="146"
            stroke="none"
            className="fill-ink font-display text-[84px] font-extrabold"
          >
            404
          </text>
          <path d="M166 184h158M166 206h158M166 228h158M166 250h92" className="seam" />
        </g>
      </svg>
      <div className="absolute left-[37%] top-[6.5%] w-[30%] -translate-x-1/2 -translate-y-1/2">
        <TapeStrip tilt={-38} className="block h-9 lg:h-12" />
      </div>
    </div>
  );
}

export default function NotFoundView() {
  useSEO(metadata);

  return (
    <div className="paint-clay flex h-full flex-col text-ink">
      <div className="page grid items-center gap-10 pb-14 pt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pb-16 lg:pt-16">
        <div>
          <h1 className="max-w-[11ch] text-[clamp(3rem,8vw,7.5rem)] leading-[0.93]">
            This page came off the wall.
          </h1>
          <p className="mt-6 max-w-[42ch] text-xl leading-snug">
            The link may be old or mistyped. Start again from one of these.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/" className="btn-line">
              Home page
            </Link>
            <Link to="/services" className="btn-line">
              Services
            </Link>
          </div>
        </div>
        <FallenPage />
      </div>
      <Ground className="mt-auto">
        <Standing box="-70 -172 140 176" className="lost-plant">
          <Plant x={0} y={0} />
        </Standing>
        <Standing box="-32 -50 54 54" className="lost-cat">
          <Cat pose="sit" />
        </Standing>
      </Ground>
    </div>
  );
}
