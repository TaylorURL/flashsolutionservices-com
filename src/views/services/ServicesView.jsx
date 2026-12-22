import Worker from '../../components/figures/Worker';
import Ground from '../../components/grounds/Ground';
import Standing from '../../components/grounds/Standing';
import { services } from '../../constants/services/ServiceConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import NotListed from './parts/NotListed';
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
              Pick a tool to see the work it does. Add the jobs you need to your list, then write
              your request.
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

      <NotListed />
    </>
  );
}
