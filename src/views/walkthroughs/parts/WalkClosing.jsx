import Clipboard from '../../../components/boards/Clipboard';
import Ground from '../../../components/grounds/Ground';
import RequestLink from '../../../components/layout/RequestLink';
import { useJobList } from '../../../hooks/requests/useJobList';
import HallDoor from './HallDoor';
import PrintButton from './PrintButton';

/** Back at the front door: everything ticked on the way around, ready to send or print. */
export default function WalkClosing() {
  const { notes } = useJobList();
  return (
    <section aria-labelledby="walk-done" className="paint-sage text-ink">
      <div className="page walk-done">
        <div>
          <h2 id="walk-done" className="text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.95]">
            That is the whole house
          </h2>
          <p className="mb-7 mt-5 max-w-[36ch] text-xl leading-snug">
            Send the list as it is, or add to it on the request form.
          </p>
          <div className="flex flex-wrap gap-4">
            <RequestLink />
            <PrintButton />
          </div>
        </div>
        <Clipboard>
          <h3 className="text-[1.75rem] leading-tight">Your list</h3>
          {notes.length ? (
            <ul className="mt-3 text-lg font-semibold">
              {notes.map((note) => (
                <li key={note} className="border-t-2 border-paint-sky py-2.5">
                  {note}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-lg">
              Nothing is ticked yet. Anything you tick on this page is written here.
            </p>
          )}
        </Clipboard>
        <div className="walk-door">
          <HallDoor />
        </div>
      </div>
      <Ground />
    </section>
  );
}
