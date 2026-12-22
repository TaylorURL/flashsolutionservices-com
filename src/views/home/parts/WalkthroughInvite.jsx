import { Link } from 'react-router-dom';
import Clipboard from '../../../components/boards/Clipboard';
import Pegboard from '../../../components/boards/Pegboard';
import CheckBox from '../../../components/forms/CheckBox';
import { areas } from '../../../constants/walkthroughs/WalkthroughConstants';
import { useJobList } from '../../../hooks/requests/useJobList';
import PegboardTools from './PegboardTools';

const SAMPLE_AREAS = ['front-door', 'kitchen', 'bathroom', 'yard'];

const samples = areas
  .filter(({ slug }) => SAMPLE_AREAS.includes(slug))
  .map(({ checks }) => checks[0]);

/** The house checklist, with four of its checks ready to tick. A tick goes on the visitor's list. */
export default function WalkthroughInvite() {
  const { hasNote, toggleNote } = useJobList();
  return (
    <section aria-labelledby="walk-your-house" className="text-ink">
      <Pegboard className="[--peg-paint:var(--mint)]">
        <div className="page grid gap-x-[7vw] gap-y-14 pt-16 lg:grid-cols-[minmax(0,34rem)_1fr] lg:pt-24">
          <Clipboard className="self-center -rotate-1 lg:mb-20">
            <ul>
              {samples.map(({ text, service }) => (
                <li key={text} className="border-b border-ink-line last:border-b-0">
                  <label className="flex cursor-pointer gap-5 py-4">
                    <CheckBox
                      className="mt-0.5"
                      checked={hasNote(text)}
                      onChange={() => toggleNote(text, service)}
                    />
                    <span className="text-xl font-semibold leading-snug">{text}</span>
                  </label>
                </li>
              ))}
            </ul>
          </Clipboard>
          <div className="flex flex-col max-lg:order-first">
            <div className="home-sign-board self-start bg-paint-butter p-6 sm:p-9">
              <h2 id="walk-your-house" className="text-[clamp(2.75rem,6vw,5rem)] leading-[0.95]">
                Walk your house
              </h2>
              <p className="mt-5 max-w-[34ch] text-xl leading-snug">
                Go room by room and tick what you find. Each tick goes on your list.
              </p>
              <Link to="/walkthrough" className="btn-line mt-7 self-start bg-white">
                Open the whole checklist
              </Link>
            </div>
            <PegboardTools className="mt-auto pt-10 max-lg:hidden" />
          </div>
        </div>
        <PegboardTools className="px-gutter pt-10 lg:hidden" />
      </Pegboard>
      <div className="home-bench" />
    </section>
  );
}
