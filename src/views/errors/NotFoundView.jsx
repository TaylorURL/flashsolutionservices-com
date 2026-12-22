import { Link } from 'react-router-dom';
import TapeStrip from '../../components/tape/TapeStrip';
import { useSEO } from '../../hooks/seo/useSEO';

const metadata = {
  title: 'Page Not Found | Flash Solution Services',
  description: 'There is no page at this address. Start from the home page or the services page.',
  robots: 'noindex',
};

export default function NotFoundView() {
  useSEO(metadata);

  return (
    <div className="page section lg:grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:items-center lg:gap-16">
      <div>
        <h1 className="max-w-[11ch] text-[clamp(3rem,8vw,7.5rem)] leading-[0.93]">
          This page came off the wall.
        </h1>
        <p className="mt-6 max-w-[42ch] text-xl leading-relaxed">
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
      {/* A page hanging from its last strip of tape, over the outline of where it was. */}
      <div aria-hidden="true" className="relative mt-12 max-w-sm lg:mt-0 lg:max-w-none">
        <svg viewBox="20 20 350 350" className="block w-full">
          <path d="M140 30h210v270H140z" className="fill-panel" />
          <g transform="rotate(26 150 42)">
            <path d="M140 30h210v270H140z" className="fill-white stroke-ink" strokeWidth="2.5" />
            <text x="164" y="146" className="fill-ink font-display text-[84px] font-extrabold">
              404
            </text>
            <path
              d="M166 184h158M166 206h158M166 228h158M166 250h92"
              className="stroke-ink-line"
              strokeWidth="5"
            />
          </g>
        </svg>
        <div className="absolute left-[37%] top-[6.5%] w-[30%] -translate-x-1/2 -translate-y-1/2">
          <TapeStrip tilt={-38} className="block h-9 lg:h-12" />
        </div>
      </div>
    </div>
  );
}
