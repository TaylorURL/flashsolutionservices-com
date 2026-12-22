import RequestLink from '../../components/layout/RequestLink';
import { services } from '../../constants/services/ServiceConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import ServiceIndex from './parts/ServiceIndex';
import ServiceSection from './parts/ServiceSection';

export const metadata = {
  title: 'Handyman Services | Flash Solution Services',
  description:
    'Drywall and paint, doors and locks, mounting, cabinets, caulk and grout, furniture assembly, gutters and siding, fences and gates. See the jobs we do and start a list.',
  path: '/services',
};

export default function ServicesView() {
  useSEO(metadata);

  return (
    <div className="page section">
      <h1 className="max-w-[12ch] text-[clamp(3.25rem,9vw,8.5rem)] leading-[0.92]">
        Small jobs, done right.
      </h1>
      <p className="mt-6 max-w-[44ch] text-xl leading-relaxed">
        Add the ones you need to your list, then send it to us.
      </p>
      <div className="mt-14 lg:mt-20 lg:grid lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-16 xl:gap-24">
        <ServiceIndex />
        <div>
          {services.map((service) => (
            <ServiceSection key={service.slug} service={service} />
          ))}
          <section className="border-t-2 border-ink pt-10 lg:pt-14">
            <h2 className="text-3xl leading-tight sm:text-4xl">Not on this page? Ask us.</h2>
            <p className="mb-7 mt-3 max-w-[48ch] text-lg leading-relaxed">
              Write any other repair in the box on the request form.
            </p>
            <RequestLink />
          </section>
        </div>
      </div>
    </div>
  );
}
