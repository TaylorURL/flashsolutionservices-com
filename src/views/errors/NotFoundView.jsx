import { Link } from 'react-router-dom';
import TapeStrip from '../../components/tape/TapeStrip';
import { useSEO } from '../../hooks/seo/useSEO';

export const metadata = {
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
      {/* The patch of cleaner paint a picture leaves behind, with its nail. */}
      <div className="relative mt-14 flex aspect-[4/3] max-w-md items-center justify-center bg-white lg:mt-0 lg:aspect-square lg:max-w-none">
        <span
          aria-hidden="true"
          className="absolute left-1/2 top-8 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-ink"
        />
        <TapeStrip tilt={-5} className="font-display text-3xl font-extrabold lg:text-5xl">
          Page missing
        </TapeStrip>
      </div>
    </div>
  );
}
