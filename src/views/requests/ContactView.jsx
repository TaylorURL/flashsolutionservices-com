import { useSEO } from '../../hooks/seo/useSEO';

const metadata = {
  title: 'Contact | Flash Solution Services',
  description: 'Contact at Flash Solution Services, a handyman service.',
  path: '/contact',
};

export default function ContactView() {
  useSEO(metadata);
  return <h1 className="page section text-5xl">Contact</h1>;
}
