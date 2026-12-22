import { Link } from 'react-router-dom';
import { useJobList } from '../../../hooks/requests/useJobList';

/** The slip that follows the visitor from area to area and counts what they tick. */
export default function WalkSlip() {
  const count = useJobList().notes.length;
  return (
    <div className="walk-slip">
      <p
        role="status"
        className="font-display text-xl font-bold leading-tight text-ink sm:text-2xl"
      >
        {count ? `${count} ${count === 1 ? 'thing' : 'things'} ticked` : 'Nothing ticked yet'}
      </p>
      <Link to="/contact" className="btn-flash !px-4 sm:!px-6">
        {count ? 'Send this list' : 'Request a visit'}
      </Link>
    </div>
  );
}
