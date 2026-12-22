const EAVE = 128;
const RIDGE = 30;

function Gutter({ from, to }) {
  return (
    <>
      <path
        className="f-trim"
        d={`M${from} 131H${to}V135Q${to} 145 ${to - 5} 145H${from + 5}Q${from} 145 ${from} 135Z`}
      />
      <path className="thin" d={`M${from} 135H${to}`} />
    </>
  );
}

/** The roof over `width` of eaves, with the gutter and its downspout. The span and drop are in house units. */
export default function Roof({ name, width, overhang, hip, chimney, dormer, joint, drop, fixed }) {
  const shingles = `shingles-${name}`;
  const wallRight = width - overhang;
  const tilt = (-Math.asin(40 / joint) * 180) / Math.PI;
  const joists = Array.from(
    { length: Math.floor((wallRight - overhang) / 36.4) },
    (_, index) => overhang + 12 + index * 36.4
  );

  return (
    <>
      <defs>
        <pattern id={shingles} width="28" height="24" patternUnits="userSpaceOnUse" y="8">
          <path className="seam-light" d="M0 0H28M0 12H28M6 0V12M20 12V24" />
        </pattern>
      </defs>

      <path className="f-brick" d={`M${chimney} 6h36v70h-36Z`} />
      <path
        className="seam"
        d={`M${chimney} 16h36m-36 10h36m-36 10h36m-36 10h36M${chimney + 12} 6v10m14 0v10m-14 0v10m14 0v10`}
      />
      <path className="f-trim" d={`M${chimney - 4} 0h44v7h-44Z`} />

      <path className="f-slate" d={`M0 ${EAVE}L${hip} ${RIDGE}H${width - hip}L${width} ${EAVE}Z`} />
      <path
        fill={`url(#${shingles})`}
        className="bare"
        d={`M0 ${EAVE}L${hip} ${RIDGE}H${width - hip}L${width} ${EAVE}Z`}
      />
      <path
        className="f-slate-dark"
        d={`M${hip - 4} ${RIDGE - 5}H${width - hip + 4}V${RIDGE + 2}H${hip - 4}Z`}
      />
      <path d={`M0 ${EAVE}L${hip} ${RIDGE}M${width} ${EAVE}L${width - hip} ${RIDGE}`} />

      <g transform={`translate(${dormer} 0)`}>
        <path className="shade bare" d="M-36 112L-20 118H60L40 62Z" />
        <path className="f-linen" d="M-34 62H34V112H-34Z" />
        <path className="seam" d="M-34 70H34M-34 78H34M-34 86H34M-34 94H34M-34 102H34" />
        <path className="f-linen" d="M-34 62L0 32L34 62Z" />
        <path className="f-slate-dark" d="M0 20L48 62L42 68L0 32L-42 68L-48 62Z" />
        <rect className="f-trim" x="-17" y="62" width="34" height="44" />
        <rect className="f-sky thin" x="-12" y="67" width="24" height="34" />
        <path className="glow bare" d="M-6 67H4L-12 92V78Z" />
        <path className="thin" d="M0 67V101M-12 84H12" />
      </g>

      <path className="f-trim" d={`M0 ${EAVE}H${width}V138H0Z`} />
      <path className="f-cavity" d={`M${overhang} 138H${wallRight}V150H${overhang}Z`} />
      <path className="f-lumber thin" d={joists.map((x) => `M${x} 138h11v8h-11Z`).join('')} />
      <path className="f-trim" d={`M${overhang} 146H${wallRight}V150H${overhang}Z`} />

      <Gutter from={joint} to={width - 2} />
      {fixed ? (
        <>
          <Gutter from={2} to={joint} />
          <path className="f-trim" d={`M5 145h8v5L${overhang - 3} 162V${drop}h-8V166L5 154Z`} />
          <path className="thin" d={`M${overhang - 13} 220h12M${overhang - 13} ${drop - 60}h12`} />
        </>
      ) : (
        <>
          <path className="f-trim" d={`M${overhang - 11} 214h8V${drop}h-8Z`} />
          <path className="thin" d={`M${overhang - 13} 240h12M${overhang - 13} ${drop - 60}h12`} />
          <path
            className="f-steel thin"
            d={`M${joint * 0.4} 131v12q0 5 5 5M${joint * 0.75} 131v8q0 4 -5 5`}
          />
          <g transform={`rotate(${tilt.toFixed(1)} ${joint} 131)`}>
            <path
              className="f-leaf thin"
              d="M22 131q-2 -9 6 -12q5 7 0 12M34 131q2 -8 11 -8q0 8 -6 8M54 131q0 -7 8 -9q3 6 -2 9"
            />
            <Gutter from={2} to={joint} />
          </g>
          <path
            className="f-leaf thin"
            d="M10 196q8 -5 12 2q-7 5 -12 -2ZM28 216q2 -8 10 -6q-1 8 -10 6Z"
          />
        </>
      )}
      <circle className="f-ink bare" cx={joint} cy="138" r="2.5" />
    </>
  );
}
