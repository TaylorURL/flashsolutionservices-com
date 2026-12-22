import { areas } from '../../constants/walkthroughs/WalkthroughConstants';
import { useJobList } from '../../hooks/requests/useJobList';
import { useSEO } from '../../hooks/seo/useSEO';

const metadata = {
  title: 'Walk Your House | Flash Solution Services',
  description:
    'A room by room checklist of small repairs. Tick what you see at the front door, kitchen, bathroom, living room, bedrooms, garage and yard, then send the list or print it.',
  path: '/walkthrough',
};

export default function WalkthroughView() {
  useSEO(metadata);
  const { hasNote, toggleNote } = useJobList();
  return (
    <div className="page section">
      <h1>Walk your house</h1>
      {areas.map(({ slug, name, checks }) => (
        <fieldset key={slug}>
          <legend>{name}</legend>
          {checks.map(({ text, service }) => (
            <label key={text} className="block">
              <input
                type="checkbox"
                checked={hasNote(text)}
                onChange={() => toggleNote(text, service)}
              />
              {text}
            </label>
          ))}
        </fieldset>
      ))}
    </div>
  );
}
