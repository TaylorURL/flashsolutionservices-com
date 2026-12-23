import { services } from '../../constants/services/ServiceConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import NotListed from './parts/NotListed';
import ServiceBand from './parts/ServiceBand';
import ServiceIndex from './parts/ServiceIndex';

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
      <section className="section">
        <div className="page grid gap-x-[6vw] gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h1 className="headline max-w-[10ch]">Small jobs, done right.</h1>
            <p className="mt-5 max-w-[38ch] text-lg leading-relaxed">
              Add the jobs you need to your list, then write your request.
            </p>
          </div>
          <ServiceIndex />
        </div>
      </section>

      {services.map((service) => (
        <ServiceBand key={service.slug} service={service} />
      ))}

      <NotListed />
    </>
  );
}
