import { areas } from '../../constants/walkthroughs/WalkthroughConstants';
import { useJobList } from '../../hooks/requests/useJobList';
import { useSEO } from '../../hooks/seo/useSEO';
import PrintList from './parts/PrintList';
import WalkArea from './parts/WalkArea';
import WalkClosing from './parts/WalkClosing';
import WalkOpening from './parts/WalkOpening';

const metadata = {
  title: 'Walk Your House | Flash Solution Services',
  description:
    'A room by room checklist of small repairs. Tick what you see at the front door, kitchen, bathroom, living room, bedrooms, garage and yard, then put the list in a request or print it.',
  path: '/walkthrough',
};

export default function WalkthroughView() {
  useSEO(metadata);
  const { notes } = useJobList();
  const latest = notes.at(-1);

  return (
    <>
      <WalkOpening />
      <div>
        {areas.map((area) => (
          <WalkArea
            key={area.slug}
            area={area}
            isLatest={area.checks.some((check) => check.text === latest)}
          />
        ))}
        <p role="status" className="sr-only">
          {notes.length > 0 && `${notes.length} ticked`}
        </p>
      </div>
      <WalkClosing />
      <PrintList />
    </>
  );
}
