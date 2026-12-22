import { company } from '../../../constants/companies/CompanyConstants';
import { areas } from '../../../constants/walkthroughs/WalkthroughConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

/** The whole checklist on one sheet of paper. It shows only in print, with the ticks made so far. */
export default function PrintList() {
  const { hasNote } = useJobList();
  return (
    <div className="print-list" aria-hidden="true">
      <p className="print-title">Walk your house</p>
      <p>
        {company.name}, {company.url.replace('https://', '')}
      </p>
      <div className="print-areas">
        {areas.map(({ slug, name, checks }) => (
          <div key={slug} className="print-area">
            <p className="print-name">{name}</p>
            {checks.map(({ text }) => (
              <p key={text} className="print-check">
                <span className="print-box">{hasNote(text) ? 'x' : ''}</span>
                {text}
              </p>
            ))}
          </div>
        ))}
        <div className="print-area">
          <p className="print-name">Anything else</p>
          <p className="print-line" />
          <p className="print-line" />
          <p className="print-line" />
        </div>
      </div>
    </div>
  );
}
