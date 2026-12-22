import { services } from '../../constants/services/ServiceConstants';

const LINES = [
  ['name', 'Name'],
  ['phone', 'Phone'],
  ['email', 'Email'],
  ['address', 'Job address'],
  ['days', 'Best days'],
];

/** The request as it stands, in the visitor's own words, with a blank for each part still to fill in. */
export default function DraftRequest({ draft }) {
  const jobs = services.filter((service) => draft.jobs.includes(service.slug));
  return (
    <>
      <h2 className="text-[1.75rem] leading-tight">Your request</h2>
      <div className="clipboard-text mt-3 text-ink">
        <dl>
          {LINES.map(([field, label]) => (
            <div key={field} className="draft-line">
              <dt>{label}</dt>
              <dd>{draft[field]}</dd>
            </div>
          ))}
          <div className="draft-block">
            <dt>Jobs</dt>
            <dd>
              {jobs.map(({ slug, name }) => (
                <span key={slug} className="block">
                  {name}
                </span>
              ))}
            </dd>
          </div>
          <div className="draft-block">
            <dt>What needs fixing</dt>
            <dd className="whitespace-pre-wrap">{draft.details}</dd>
          </div>
        </dl>
      </div>
    </>
  );
}
