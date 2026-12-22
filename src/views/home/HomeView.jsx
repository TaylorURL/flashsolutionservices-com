import { useSEO } from '../../hooks/seo/useSEO';
import { businessSchema } from '../../utils/seo/StructuredDataUtility';
import HouseHero from './parts/HouseHero';
import HowItGoes from './parts/HowItGoes';
import RequestList from './parts/RequestList';
import ServiceIndex from './parts/ServiceIndex';

const metadata = {
  title: 'Flash Solution Services | Handyman services',
  description:
    'Flash Solution Services does handyman repairs: drywall, doors, mounting, cabinets, caulk, furniture assembly, gutters and fences. Pick what needs fixing and send your list.',
  path: '/',
};

const structuredData = [businessSchema];

export default function HomeView() {
  useSEO(metadata, structuredData);

  return (
    <>
      <HouseHero />
      <div className="page grid gap-x-[5vw] lg:grid-cols-[minmax(20rem,25rem)_1fr]">
        <RequestList />
        <ServiceIndex />
      </div>
      <HowItGoes />
    </>
  );
}
