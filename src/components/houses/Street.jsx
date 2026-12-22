const FAR = 'M-4000';

/** The sidewalk, the curb and the near lane, running past both edges of the page. `name` keeps its pattern apart from another street. */
export default function Street({ name }) {
  return (
    <>
      <defs>
        <pattern id={`sidewalk-${name}`} width="92" height="22" patternUnits="userSpaceOnUse">
          <path className="seam" d="M50 0L44 22" />
        </pattern>
      </defs>
      <path className="f-slate" d={`${FAR} 28h9000v90h-9000Z`} />
      <path className="f-stone" d={`${FAR} 0h9000v22h-9000Z`} />
      <rect className="bare" fill={`url(#sidewalk-${name})`} x="-4002" width="9016" height="22" />
      <path className="f-trim" d={`${FAR} 22h9000v7h-9000Z`} />
      <path className="shade bare" d={`${FAR} 30h9000v5h-9000Z`} />
    </>
  );
}
