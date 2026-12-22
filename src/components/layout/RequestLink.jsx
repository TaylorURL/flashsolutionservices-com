import { Link } from 'react-router-dom';
import { useJobList } from '../../hooks/requests/useJobList';

/** The one yellow button: it opens the contact page, and counts the jobs picked so far. */
export default function RequestLink({ className = '', ...rest }) {
  const { picked } = useJobList();
  return (
    <Link to="/contact" className={`btn-flash ${className}`} {...rest}>
      {picked.length ? `Request a visit (${picked.length})` : 'Request a visit'}
    </Link>
  );
}
