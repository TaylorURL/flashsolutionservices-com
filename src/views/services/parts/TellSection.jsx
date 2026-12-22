import RequestLink from '../../../components/layout/RequestLink';
import DeskObjects from './DeskObjects';

/** What to write in the request, on paper that lies on a table seen from above. */
export default function TellSection({ service, layout }) {
  const { desk, paper, flip, titles } = layout;
  return (
    <section
      aria-labelledby="tell"
      className={`desk desk-${desk} ${flip ? 'desk-flip' : ''} text-ink`}
    >
      <div className="page desk-top">
        <div className={`paper paper-${paper}`}>
          <h2 id="tell" className="text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.98]">
            {titles.tell}
          </h2>
          <ul className="paper-lines">
            {service.tell.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <RequestLink className="mt-8" />
        </div>
        <DeskObjects slug={service.slug} />
      </div>
    </section>
  );
}
