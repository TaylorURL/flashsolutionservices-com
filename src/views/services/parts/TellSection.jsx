import RequestLink from '../../../components/layout/RequestLink';

/** What to write in the request. */
export default function TellSection({ service, layout: { titles } }) {
  return (
    <section aria-labelledby="tell" className="section on-dark bg-ink">
      <div className="page grid gap-x-[6vw] gap-y-8 lg:grid-cols-2">
        <div>
          <h2 id="tell" className="title max-w-[14ch]">
            {titles.tell}
          </h2>
          <RequestLink className="mt-8 max-lg:hidden" />
        </div>
        <ul className="text-lg leading-relaxed">
          {service.tell.map((line) => (
            <li key={line} className="border-t border-ink-line py-5">
              {line}
            </li>
          ))}
        </ul>
        <RequestLink className="justify-self-start lg:hidden" />
      </div>
    </section>
  );
}
