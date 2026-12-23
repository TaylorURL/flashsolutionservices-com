import RequestLink from '../../../components/layout/RequestLink';
import Sheet from '../../../components/sheets/Sheet';
import { useJobList } from '../../../hooks/requests/useJobList';
import PrintButton from './PrintButton';

/** Everything ticked on the way around, ready for the request form or for paper. */
export default function WalkClosing() {
  const { notes } = useJobList();
  return (
    <section aria-labelledby="walk-done" className="section bg-panel">
      <div className="page grid items-start gap-x-[6vw] gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <div>
          <h2 id="walk-done" className="title">
            That is the whole house
          </h2>
          <p className="mb-8 mt-4 max-w-[42ch] text-lg leading-relaxed">
            Your list goes with you to the request form, where you can add to it.
          </p>
          <div className="flex flex-wrap gap-3">
            <RequestLink />
            <PrintButton />
          </div>
        </div>
        <Sheet>
          <h3 className="text-2xl leading-tight">Your list</h3>
          {notes.length ? (
            <ul className="mt-4 font-medium text-ink">
              {notes.map((note) => (
                <li key={note} className="border-t border-ink-line py-3">
                  {note}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2">
              Nothing is ticked yet. Anything you tick on this page is written here.
            </p>
          )}
        </Sheet>
      </div>
    </section>
  );
}
