import { Link } from 'react-router-dom';
import { useJobList } from '../../../hooks/requests/useJobList';

/** The count of what is ticked so far, on a slip lying on the floor of the area ticked last. */
export default function WalkSlip() {
  const count = useJobList().notes.length;
  return (
    <div className="walk-slip">
      <p className="font-display text-xl font-bold leading-tight text-ink sm:text-2xl">
        {count} {count === 1 ? 'thing' : 'things'} ticked
      </p>
      <Link to="/contact" className="btn-flash !px-4 sm:!px-6">
        Take this list
      </Link>
    </div>
  );
}
