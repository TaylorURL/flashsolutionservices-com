import RequestForm from '../../components/forms/RequestForm';
import { useSEO } from '../../hooks/seo/useSEO';

export const metadata = {
  title: 'Send Your Repair List | Flash Solution Services',
  description:
    'Check off the jobs that need doing around the house, describe what is wrong and say where it is. Drywall, doors, mounting, caulk, assembly, gutters, fences and more.',
  path: '/contact',
};

export default function ContactView() {
  useSEO(metadata);

  return (
    <div className="page section lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start lg:gap-16 xl:gap-24">
      <header className="lg:sticky lg:top-[calc(var(--header-height)+3rem)]">
        <h1 className="text-[clamp(3rem,6.5vw,6rem)] leading-[0.95]">Send us your list</h1>
        <p className="mt-5 max-w-[36ch] text-xl leading-relaxed">
          Check off the jobs you need, tell us what is wrong and say where the work is.
        </p>
      </header>
      <div className="mt-10 lg:mt-2">
        <RequestForm />
      </div>
    </div>
  );
}
