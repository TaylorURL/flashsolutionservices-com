import '../../styles/Home.css';
import { useSEO } from '../../hooks/seo/useSEO';
import { businessSchema } from '../../utils/seo/StructuredDataUtility';
import GoodTimes from './parts/GoodTimes';
import HouseHero from './parts/HouseHero';
import HowItGoes from './parts/HowItGoes';
import Questions from './parts/Questions';
import SeeTheFix from './parts/SeeTheFix';
import ServiceWall from './parts/ServiceWall';
import WalkthroughInvite from './parts/WalkthroughInvite';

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
      <ServiceWall />
      <SeeTheFix />
      <GoodTimes />
      <HowItGoes />
      <WalkthroughInvite />
      <Questions />
    </>
  );
}
