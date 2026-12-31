import { Link } from 'react-router-dom';
import { useJobList } from '../../hooks/requests/useJobList';

/** Stands in for a page whose script would not download. */
export default function UnopenedPage() {
  const hasText = useJobList().hasDraftText();
  return (
    <div className="page section">
      <h1 className="headline max-w-[14ch]">This page did not open.</h1>
      <p className="mt-5 max-w-[42ch] text-lg leading-relaxed">
        {hasText
          ? 'What you wrote is still on the request form. Loading this page again clears it, so finish your request first.'
          : 'Check your connection, then load the page again.'}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        {hasText && (
          <Link to="/contact" className="btn-line">
            Back to My Request
          </Link>
        )}
        <button type="button" onClick={() => window.location.reload()} className="btn-line">
          Load Again
        </button>
      </div>
    </div>
  );
}
