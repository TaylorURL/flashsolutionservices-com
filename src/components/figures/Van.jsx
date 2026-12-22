import Figure from './Figure';

function Wheel({ x }) {
  return (
    <g transform={`translate(${x} -19)`}>
      <circle className="f-ink" r="18" />
      <circle className="f-steel" r="10.5" />
      <circle className="f-slate thin" r="3" />
      <path
        className="thin"
        d="M0 -9V-5M0 9V5M-9 0H-5M9 0H5M-6 -6L-4 -4M6 6L4 4M6 -6L4 -4M-6 6L-4 4"
      />
    </g>
  );
}

/** The company's name over the bolt from its mark. It is drawn about its own middle, so a turned van still reads. */
function Lettering() {
  return (
    <>
      <path
        className="f-tape bare"
        transform="translate(-80 -26) scale(1.25)"
        d="M12.6 1.6 15 3l2.4-1.8L19.8 3l2.5-1.7L24.6 3l2.5-1.5L20.6 15H29L16.8 32.8l-1.3 2.4-1.5-1.5-1.1 2.8-1.2-1.6-1.4 2.2L14.2 22H4.6z"
      />
      <text className="van-name" x="-39" y="3" fontSize="38">
        Flash
      </text>
      <text className="van-name" x="-38" y="19" fontSize="13.6">
        Solution Services
      </text>
    </>
  );
}

function RoofLadder() {
  return (
    <>
      <path className="f-slate thin" d="M40 -132H46V-122H40ZM158 -132H164V-122H158Z" />
      <path className="f-oak thin" d="M14 -141H202V-137H14ZM14 -135H202V-131H14Z" />
      <path
        className="thin"
        d="M30 -137v2M54 -137v2M78 -137v2M102 -137v2M126 -137v2M150 -137v2M174 -137v2M192 -137v2"
      />
    </>
  );
}

/** The company van, 300 units long and facing right, with its middle at `x`. `ladder` straps one to the roof. */
export default function Van({ ladder = false, ...place }) {
  return (
    <Figure {...place}>
      <g transform="translate(-150 0)">
        <path className="shade bare" d="M4 2Q150 9 298 2L290 -8H12Z" />
        {ladder && <RoofLadder />}
        <path
          className="f-trim"
          d="M8 -22V-110Q8 -123 21 -124Q110 -128 192 -124Q204 -123 211 -115L243 -77Q271 -73 283 -64Q293 -56 293 -40V-22Q293 -17 288 -17H263A25 25 0 0 0 213 -17H83A25 25 0 0 0 33 -17H13Q8 -17 8 -22Z"
        />
        <path
          className="f-cavity bare"
          d="M33 -17A25 25 0 0 1 83 -17ZM213 -17A25 25 0 0 1 263 -17Z"
        />
        <path
          className="shade bare"
          d="M9 -36H292V-22Q292 -18 288 -18H263A25 25 0 0 0 213 -18H83A25 25 0 0 0 33 -18H13Q9 -18 9 -22Z"
        />
        <path className="f-sky" d="M194 -112H205Q208 -112 210 -109L233 -80V-74H194Z" />
        <path className="glow bare" d="M199 -111H205L220 -92L212 -75H199Z" />
        <path d="M215 -112L244 -77" />
        <path className="thin" d="M188 -117V-19M188 -117H202M239 -75V-46Q230 -45 220 -40" />
        <path className="thin" d="M194 -62H205V-58H194Z" />
        <path className="f-ink" d="M231 -88Q239 -90 239 -82V-76H232Z" />
        <path className="seam" d="M14 -47H182M20 -118Q100 -121 186 -118M250 -66Q268 -64 280 -58" />
        <path className="f-lamp thin" d="M276 -62Q288 -57 290 -46H279Q274 -52 276 -62Z" />
        <path className="f-rust thin" d="M8 -78H14V-54H8Z" />
        <path
          className="f-slate"
          d="M268 -31H294Q298 -31 298 -26V-20Q298 -16 294 -16H266ZM5 -30H28L32 -16H9Q5 -16 5 -20Z"
        />
        <path className="f-steel thin" d="M90 -20H206V-15H90Z" />
        <Wheel x={58} />
        <Wheel x={238} />
        <g transform={`translate(102 -80) scale(${place.flip ? -1 : 1} 1)`}>
          <Lettering />
        </g>
      </g>
    </Figure>
  );
}
