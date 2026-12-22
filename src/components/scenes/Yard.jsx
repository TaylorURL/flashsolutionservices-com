const TOP = 262;
const BASE = 508;
const RAILS = [308, 446];

/** The outline of one fence board standing at `x`. */
const picket = (x, width = 38) =>
  `M${x} ${BASE}V${TOP}L${x + width / 2} ${TOP - 24}L${x + width} ${TOP}V${BASE}Z`;

/** Boards with their grain and the shade down one side, `width` units each, as one part of a fence or gate. */
export function Pickets({ at, width = 38, paint = 'f-trim' }) {
  return (
    <>
      <path className={paint} d={at.map((x) => picket(x, width)).join('')} />
      <path
        className="seam"
        d={at
          .map((x) => `M${x + 11} ${TOP + 5}V${BASE - 9}M${x + 25} ${TOP + 35}V${BASE - 35}`)
          .join('')}
      />
      <path
        className="shade bare"
        d={at.map((x) => `M${x + width - 8} ${TOP}h7V${BASE}h-7Z`).join('')}
      />
    </>
  );
}

/** A run of picket fence on two rails, its foot at 508. `pickets` lists where each board stands. */
export function Fence({ from, to, pickets }) {
  return (
    <g>
      <path
        className="f-trim"
        d={RAILS.map((y) => `M${from} ${y}H${to}V${y + 24}H${from}Z`).join('')}
      />
      <Pickets at={pickets} />
      <path
        className="f-ink bare"
        d={pickets
          .flatMap((x) =>
            RAILS.map((y) => `M${x + 11} ${y + 10}h4v4h-4zM${x + 23} ${y + 10}h4v4h-4z`)
          )
          .join('')}
      />
    </g>
  );
}

/** A round tree, placed by the foot of its trunk. */
export function Tree({ x, y }) {
  return (
    <g transform={`translate(${x - 114} ${y - 440})`}>
      <path className="f-oak-dark" d="M94 440Q106 340 98 230H128Q124 340 138 440Z" />
      <path
        className="f-leaf"
        d="M20 236Q-26 214 0 172Q-14 128 36 118Q56 70 110 86Q162 68 186 114Q236 126 220 172Q242 214 194 234Q166 264 126 244Q76 270 20 236Z"
      />
      <path
        className="leaf-line"
        d="M34 176Q48 160 66 170M92 128Q108 112 124 124M150 160Q166 146 184 158M76 216Q92 202 108 214M146 212Q162 200 176 210"
      />
    </g>
  );
}

/** A clipped bush, placed by the middle of its foot. */
export function Shrub({ x, y = 566, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className="shade bare" d="M-84 0H104L84 12H-80Z" />
      <path
        className="f-leaf"
        d="M-78 2Q-108 -30 -70 -52Q-72 -92 -30 -90Q0 -118 30 -90Q72 -94 70 -54Q108 -34 78 2Z"
      />
      <path
        className="leaf-line"
        d="M-52 -30Q-40 -44 -26 -34M-20 -66Q-6 -80 8 -68M26 -40Q40 -54 54 -42M-10 -18Q4 -30 18 -20"
      />
    </g>
  );
}

/** A cloud with a flat foot, placed by its left end. */
export function Cloud({ x, y }) {
  return (
    <path
      className="f-trim bare"
      transform={`translate(${x} ${y})`}
      d="M0 0Q4 -30 38 -26Q56 -56 94 -40Q130 -48 136 -18Q166 -16 164 0Z"
    />
  );
}
