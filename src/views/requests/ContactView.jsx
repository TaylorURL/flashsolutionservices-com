import RequestForm from '../../components/forms/RequestForm';
import { useSEO } from '../../hooks/seo/useSEO';

const metadata = {
  title: 'Write Your Repair List | Flash Solution Services',
  description:
    'Check off the jobs that need doing around the house, describe what is wrong and say where it is. Drywall, doors, mounting, caulk, assembly, gutters, fences and more.',
  path: '/contact',
};

export default function ContactView() {
  useSEO(metadata);

  return (
    <div className="page section">
      <header>
        <h1 className="headline">Write up your list</h1>
        <p className="mt-5 max-w-[42ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
          Check off the jobs you need, tell us what is wrong and say where the work is.
        </p>
      </header>
      <RequestForm />
    </div>
  );
}
