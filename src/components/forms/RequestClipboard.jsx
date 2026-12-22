import Cat from '../figures/Cat';
import DraftRequest from './DraftRequest';
import ReadyRequest from './ReadyRequest';

/** The clipboard beside the form: it fills in while the visitor types, and holds the finished request to copy. */
export default function RequestClipboard({ draft, request }) {
  return (
    <div className="clipboard request-board">
      <svg className="house-art standing request-cat" viewBox="-29 -36 56 38" aria-hidden="true">
        <Cat pose="loaf" />
      </svg>
      <div aria-hidden="true" className="clipboard-clip" />
      <div className="clipboard-paper">
        {request ? (
          <ReadyRequest key={request.body} text={request.body} />
        ) : (
          <DraftRequest draft={draft} />
        )}
      </div>
    </div>
  );
}
