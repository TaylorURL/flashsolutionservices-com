import { Link } from 'react-router-dom';
import Cat from '../../components/figures/Cat';
import Worker from '../../components/figures/Worker';
import Ground from '../../components/grounds/Ground';
import Standing from '../../components/grounds/Standing';
import RequestLink from '../../components/layout/RequestLink';
import { services } from '../../constants/services/ServiceConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import ServiceBand from './parts/ServiceBand';
import ToolWall from './parts/ToolWall';

const metadata = {
  title: 'Handyman Services | Flash Solution Services',
  description:
    'Drywall and paint, doors and locks, mounting, cabinets, caulk and grout, furniture assembly, gutters and siding, fences and gates. See the jobs we do and start a list.',
  path: '/services',
};

export default function ServicesView() {
  useSEO(metadata);

  return (
    <>
      <section className="paint-butter flex flex-col text-ink lg:min-h-[min(calc(100svh-var(--header-height)),56vw)]">
        <div className="page grid gap-10 pt-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:pt-16">
          <div>
            <h1 className="max-w-[9ch] text-[clamp(3.25rem,7.4vw,7.5rem)] leading-[0.92]">
              Small jobs, done right.
            </h1>
            <p className="mt-6 max-w-[34ch] text-xl leading-snug">
              Pick a tool to see the work it does. Add the jobs you need to your list, then send it
              to us.
            </p>
          </div>
          <ToolWall className="self-start lg:mb-12" />
        </div>
        <Ground className="mt-28 lg:mt-auto">
          <Standing box="-60 -120 120 124" className="services-worker">
            <Worker pose="carry" />
          </Standing>
        </Ground>
      </section>

      {services.map((service) => (
        <ServiceBand key={service.slug} service={service} />
      ))}

      <section className="paint-clay text-ink">
        <div className="page grid gap-10 pt-16 lg:grid-cols-2 lg:gap-20 lg:pt-24">
          <div>
            <h2 className="max-w-[12ch] text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95]">
              Not on this page? Ask us.
            </h2>
            <p className="mb-7 mt-5 max-w-[40ch] text-xl leading-snug">
              Write any other repair in the box on the request form.
            </p>
            <RequestLink />
          </div>
          <div className="lg:pt-2">
            <h2 className="max-w-[14ch] text-[clamp(2rem,3.6vw,3.25rem)] leading-none">
              Not sure what needs doing?
            </h2>
            <p className="mb-6 mt-4 max-w-[40ch] text-xl leading-snug">
              Walk through the house with our checklist and tick what you see.
            </p>
            <Link to="/walkthrough" className="btn-line">
              Walk your house
            </Link>
          </div>
        </div>
        <Ground className="mt-20 lg:mt-24">
          <Standing box="-34 -48 70 52" className="services-cat">
            <Cat pose="walk" />
          </Standing>
        </Ground>
      </section>
    </>
  );
}
