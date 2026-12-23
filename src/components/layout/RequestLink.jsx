import { Link } from 'react-router-dom';
import { useJobList } from '../../hooks/requests/useJobList';

/** The one gold button: it opens the contact page, and counts the jobs picked so far. */
export default function RequestLink({ className = '', ...rest }) {
  const { picked } = useJobList();
  return (
    <Link to="/contact" className={`btn-flash ${className}`} {...rest}>
      Request a Visit
      {picked.length > 0 && <span className="request-count">({picked.length})</span>}
    </Link>
  );
}
