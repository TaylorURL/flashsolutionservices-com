import { useSEO } from '../../hooks/seo/useSEO';
import { businessSchema } from '../../utils/seo/StructuredDataUtility';

const metadata = {
  title: 'Flash Solution Services | Handyman services',
  description: 'Flash Solution Services does handyman work around the house.',
  path: '/',
};

const jsonLd = [businessSchema];

export default function HomeView() {
  useSEO(metadata, jsonLd);
  return <h1 className="page section text-5xl">Flash Solution Services</h1>;
}
