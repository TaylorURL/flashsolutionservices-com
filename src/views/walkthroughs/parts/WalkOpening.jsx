import { Link } from 'react-router-dom';
import Clipboard from '../../../components/boards/Clipboard';
import Van from '../../../components/figures/Van';
import Worker from '../../../components/figures/Worker';
import Ground from '../../../components/grounds/Ground';
import Standing from '../../../components/grounds/Standing';
import { areas } from '../../../constants/walkthroughs/WalkthroughConstants';
import { useJobList } from '../../../hooks/requests/useJobList';
import PrintButton from './PrintButton';

/** The seven areas on a clipboard, each with a way down to it and a count of what is ticked there. */
function AreaBoard() {
  const { hasNote } = useJobList();
  return (
    <nav aria-label="Areas of the house" className="walk-board">
      <Clipboard>
        <ul>
          {areas.map(({ slug, name, checks }) => {
            const ticked = checks.filter((check) => hasNote(check.text)).length;
            return (
              <li key={slug} className="border-b-2 border-paint-sky last:border-b-0">
                <Link
                  to={`#${slug}`}
                  className="flex min-h-[3.25rem] items-center justify-between gap-4 font-display text-[1.375rem] font-bold leading-tight text-ink underline decoration-transparent decoration-2 underline-offset-4 transition-colors hover:decoration-current lg:min-h-[3.75rem] lg:text-[1.625rem]"
                >
                  {name}
                  <span className="whitespace-nowrap font-sans text-base font-semibold">
                    {ticked ? `${ticked} ticked` : `${checks.length} checks`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Clipboard>
    </nav>
  );
}

export default function WalkOpening() {
  return (
    <section className="paint-sky flex flex-col text-ink lg:min-h-[min(calc(100svh-var(--header-height)),56vw)]">
      <div className="page grid gap-10 pt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pt-16">
        <div>
          <h1 className="max-w-[9ch] text-[clamp(3.5rem,8.4vw,8.5rem)] leading-[0.92]">
            Walk your house
          </h1>
          <p className="mb-7 mt-6 max-w-[38ch] text-xl leading-snug">
            Start at the front door and tick what you see. Your list goes with you to the request
            form, or onto paper.
          </p>
          <PrintButton />
        </div>
        <AreaBoard />
      </div>
      <Ground kind="grass" className="walk-lawn">
        <Standing box="-152 -146 304 152" className="walk-van">
          <Van ladder />
        </Standing>
        <Standing box="-50 -124 100 128" className="walk-worker">
          <Worker pose="wave" />
        </Standing>
      </Ground>
    </section>
  );
}
