import { Link } from 'react-router-dom';
import CheckBox from '../../../components/forms/CheckBox';
import Sheet from '../../../components/sheets/Sheet';
import { areas } from '../../../constants/walkthroughs/WalkthroughConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

const SAMPLE_AREAS = ['front-door', 'kitchen', 'bathroom', 'yard'];

const samples = areas
  .filter(({ slug }) => SAMPLE_AREAS.includes(slug))
  .map(({ checks }) => checks[0]);

/** The house checklist, with four of its checks ready to tick. A tick goes on the visitor's list. */
export default function WalkthroughInvite() {
  const { hasNote, toggleNote } = useJobList();
  return (
    <section aria-labelledby="walk-your-house" className="section on-dark bg-ink">
      <div className="page grid items-center gap-x-[7vw] gap-y-10 lg:grid-cols-2">
        <div>
          <h2 id="walk-your-house" className="title">
            Walk your house
          </h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed">
            Go room by room and tick what you find. Each tick goes on your list.
          </p>
          <Link to="/walkthrough" className="btn-line mt-7">
            Open the Whole Checklist
          </Link>
        </div>
        <Sheet>
          <ul className="-my-3">
            {samples.map(({ text, service }) => (
              <li key={text} className="border-b border-ink-line last:border-b-0">
                <label className="flex cursor-pointer items-center gap-4 py-4">
                  <CheckBox checked={hasNote(text)} onChange={() => toggleNote(text, service)} />
                  <span className="text-lg font-medium leading-snug text-ink">{text}</span>
                </label>
              </li>
            ))}
          </ul>
        </Sheet>
      </div>
    </section>
  );
}
