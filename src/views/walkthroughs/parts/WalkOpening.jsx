import { Link } from 'react-router-dom';
import Sheet from '../../../components/sheets/Sheet';
import { areas } from '../../../constants/walkthroughs/WalkthroughConstants';
import { useJobList } from '../../../hooks/requests/useJobList';
import PrintButton from './PrintButton';

/** The seven areas, each with a way down to it and a count of what is ticked there. */
function AreaIndex() {
  const { hasNote } = useJobList();
  return (
    <nav aria-label="Areas of the house">
      <Sheet>
        <ul className="-my-3">
          {areas.map(({ slug, name, checks }) => {
            const ticked = checks.filter((check) => hasNote(check.text)).length;
            return (
              <li key={slug} className="border-b border-ink-line last:border-b-0">
                <Link
                  to={`#${slug}`}
                  className="flex min-h-[3.25rem] items-center justify-between gap-4 text-lg font-medium leading-tight text-ink underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-150 hover:decoration-current"
                >
                  {name}
                  <span className="whitespace-nowrap text-[0.9375rem] font-normal text-ink-body">
                    {ticked ? `${ticked} ticked` : `${checks.length} checks`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Sheet>
    </nav>
  );
}

export default function WalkOpening() {
  return (
    <section className="section">
      <div className="page grid items-center gap-x-[6vw] gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <h1 className="headline">Walk your house</h1>
          <p className="mb-8 mt-5 max-w-[42ch] text-lg leading-relaxed lg:text-xl lg:leading-relaxed">
            Start at the front door and tick what you see. Your list goes with you to the request
            form, or onto paper.
          </p>
          <PrintButton />
        </div>
        <AreaIndex />
      </div>
    </section>
  );
}
