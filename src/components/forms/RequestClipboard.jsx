import Clipboard from '../boards/Clipboard';
import Lion from '../figures/Lion';
import DraftRequest from './DraftRequest';
import ReadyRequest from './ReadyRequest';

/** The clipboard beside the form: it fills in while the visitor types, and holds the finished request to copy. */
export default function RequestClipboard({ draft, request }) {
  return (
    <Clipboard
      className="request-board"
      on={
        <svg className="house-art standing request-lion" viewBox="-27 -38 56 40" aria-hidden="true">
          <Lion pose="loaf" flip />
        </svg>
      }
    >
      {request ? (
        <ReadyRequest key={request.body} text={request.body} />
      ) : (
        <DraftRequest draft={draft} />
      )}
    </Clipboard>
  );
}
