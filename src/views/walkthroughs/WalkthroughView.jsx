import { areas } from '../../constants/walkthroughs/WalkthroughConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import PrintList from './parts/PrintList';
import WalkArea from './parts/WalkArea';
import WalkClosing from './parts/WalkClosing';
import WalkOpening from './parts/WalkOpening';
import WalkSlip from './parts/WalkSlip';

const metadata = {
  title: 'Walk Your House | Flash Solution Services',
  description:
    'A room by room checklist of small repairs. Tick what you see at the front door, kitchen, bathroom, living room, bedrooms, garage and yard, then send the list or print it.',
  path: '/walkthrough',
};

export default function WalkthroughView() {
  useSEO(metadata);

  return (
    <>
      <WalkOpening />
      <div>
        {areas.map((area) => (
          <WalkArea key={area.slug} area={area} />
        ))}
        <WalkSlip />
      </div>
      <WalkClosing />
      <PrintList />
    </>
  );
}
