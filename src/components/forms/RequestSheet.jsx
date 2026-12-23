import Sheet from '../sheets/Sheet';
import DraftRequest from './DraftRequest';
import ReadyRequest from './ReadyRequest';

/** The sheet beside the form: it fills in while the visitor types, and holds the finished request to copy. */
export default function RequestSheet({ draft, request }) {
  const begun = Object.values(draft).some((value) => value.length > 0);
  return (
    <Sheet className={`request-sheet ${begun || request ? '' : 'max-lg:hidden'}`}>
      {request ? (
        <ReadyRequest key={request.body} text={request.body} />
      ) : (
        <DraftRequest draft={draft} />
      )}
    </Sheet>
  );
}
