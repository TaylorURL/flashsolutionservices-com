import { Link } from 'react-router-dom';
import { useJobList } from '../../../hooks/requests/useJobList';

/** The count of what is ticked so far, under the area ticked last. */
export default function WalkSlip() {
  const count = useJobList().notes.length;
  return (
    <div className="walk-slip">
      <p className="font-semibold leading-tight text-ink">{count} ticked</p>
      <Link to="/contact" className="btn-flash !px-4 sm:!px-6">
        Put this in my request
      </Link>
    </div>
  );
}
