import { Link } from 'react-router-dom';
import LionFace from '../../components/figures/LionFace';
import { useSEO } from '../../hooks/seo/useSEO';

const metadata = {
  title: 'Page Not Found | Flash Solution Services',
  description: 'There is no page at this address. Start from the home page or the services page.',
  robots: 'noindex',
};

export default function NotFoundView() {
  useSEO(metadata);

  return (
    <div className="page section grid items-center gap-x-[6vw] gap-y-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
      <div>
        <h1 className="headline max-w-[12ch]">We can’t find that page.</h1>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed">
          The link may be old or mistyped. Start again from one of these.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link to="/" className="btn-line">
            Home Page
          </Link>
          <Link to="/services" className="btn-line">
            Services
          </Link>
        </div>
      </div>
      <svg
        viewBox="-50 -51 100 102"
        aria-hidden="true"
        className="w-full max-w-[14rem] lg:max-w-[24rem]"
      >
        <LionFace />
      </svg>
    </div>
  );
}
