import Worker from '../../components/figures/Worker';
import RequestForm from '../../components/forms/RequestForm';
import Ground from '../../components/grounds/Ground';
import Standing from '../../components/grounds/Standing';
import { Plant } from '../../components/scenes/Furnishings';
import { PaintCan } from '../../components/tools/Tools';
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
    <div className="paint-mint">
      <div className="page pb-44 pt-10 lg:pb-40 lg:pt-14">
        <header className="text-ink lg:flex lg:items-end lg:justify-between lg:gap-16">
          <h1 className="text-[clamp(3rem,7.4vw,7.25rem)] leading-[0.93]">Write up your list</h1>
          <p className="mt-5 max-w-[36ch] text-xl leading-snug lg:mb-2">
            Check off the jobs you need, tell us what is wrong and say where the work is.
          </p>
        </header>
        <RequestForm />
      </div>
      <Ground>
        <Standing box="-60 -120 120 124" className="contact-worker">
          <Worker pose="kneel" />
        </Standing>
        <Standing box="-70 -172 140 176" className="contact-plant">
          <Plant x={0} y={0} />
        </Standing>
        <Standing box="-66 -104 160 112" className="contact-paint">
          <PaintCan x={0} y={0} paint="f-mint" />
        </Standing>
      </Ground>
    </div>
  );
}
