/** A lantern standing on the point `x`, `y`. Lit, it throws a soft ring of light. */
export default function Lantern({ x, y, lit }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {lit && (
        <>
          <circle className="halo bare" cy="-13" r="40" />
          <circle className="halo bare" cy="-13" r="24" />
        </>
      )}
      <path className="f-ink" d="M-5 0H5V-3H-5ZM-3 -25H3V-28H-3Z" />
      <path className={lit ? 'f-lamp' : 'f-linen'} d="M-6 -3L-8 -19H8L6 -3Z" />
      <path className="thin" d="M0 -3V-19" />
      <path className="f-slate-dark" d="M-10 -19L-4 -25H4L10 -19Z" />
    </g>
  );
}
