import RequestLink from '../../../components/layout/RequestLink';

function TapeMeasure() {
  return (
    <svg className="house-art desk-measure" viewBox="0 0 260 130" aria-hidden="true">
      <path className="shade bare" d="M14 20H118V126H14ZM118 100H256V122H118Z" />
      <path className="f-lamp" d="M112 90H246V110H112Z" />
      <path
        className="thin"
        d="M128 90v8M142 90v12M156 90v8M170 90v12M184 90v8M198 90v12M212 90v8M226 90v12"
      />
      <path className="f-steel" d="M246 86H252V116H246Z" />
      <path
        className="f-rust"
        d="M8 34Q8 10 32 10H88Q114 10 114 36V102Q114 114 102 114H20Q8 114 8 102Z"
      />
      <circle className="f-slate-dark" cx="60" cy="60" r="32" />
      <circle className="f-steel" cx="60" cy="60" r="20" />
      <path className="glow bare" d="M46 50Q52 42 62 42L50 66Q44 60 46 50Z" />
    </svg>
  );
}

function Mug() {
  return (
    <svg className="house-art desk-mug" viewBox="0 0 170 150" aria-hidden="true">
      <circle className="shade bare" cx="82" cy="84" r="64" />
      <path className="f-butter" d="M120 58H150Q162 58 162 72T150 88H120Z" />
      <circle className="f-butter" cx="74" cy="72" r="62" />
      <circle className="f-trim thin" cx="74" cy="72" r="52" />
      <circle className="f-oak-dark thin" cx="74" cy="72" r="46" />
      <path className="glow bare" d="M42 56Q52 36 74 34Q60 44 54 62Z" opacity="0.5" />
    </svg>
  );
}

function Pencil() {
  return (
    <svg className="house-art desk-pencil" viewBox="0 0 300 30" aria-hidden="true">
      <path className="shade bare" d="M14 12H262L292 20L262 28H14Z" />
      <path className="f-rust" d="M4 4H24V24H4Z" />
      <path className="f-steel thin" d="M24 4H40V24H24Z" />
      <path className="f-lamp" d="M40 4H256V24H40Z" />
      <path className="thin" d="M40 11H256M40 17H256" />
      <path className="f-lumber" d="M256 4L290 14L256 24Z" />
      <path className="f-ink bare" d="M278 10.5L290 14L278 17.5Z" />
    </svg>
  );
}

/** What to write in the request, on a notepad that lies on a desk seen from above. */
export default function TellSection({ service, layout }) {
  return (
    <section aria-labelledby="tell" className="desk text-ink">
      <div className="page desk-top">
        <div className="desk-pad">
          <div aria-hidden="true" className="desk-spiral" />
          <h2 id="tell" className="text-[clamp(2.25rem,4.4vw,4rem)] leading-[0.98]">
            {layout.titles.tell}
          </h2>
          <ul className="desk-lines">
            {service.tell.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
          <RequestLink className="mt-8" />
        </div>
        <Pencil />
        <TapeMeasure />
        <Mug />
      </div>
    </section>
  );
}
