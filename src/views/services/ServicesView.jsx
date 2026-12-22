import { useSEO } from '../../hooks/seo/useSEO';

const metadata = {
  title: 'Services | Flash Solution Services',
  description: 'Services at Flash Solution Services, a handyman service.',
  path: '/services',
};

export default function ServicesView() {
  useSEO(metadata);
  return <h1 className="page section text-5xl">Services</h1>;
}
