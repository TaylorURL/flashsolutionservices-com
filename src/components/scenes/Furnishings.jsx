/** A framed landscape, placed by its top left corner. */
export function Picture({ x, y, turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path className="shade bare" d="M8 10H206V170H8Z" />
      <rect className="f-oak-dark" width="198" height="160" />
      <path className="seam" d="M0 0L14 14M198 0L184 14M0 160L14 146M198 160L184 146" />
      <rect className="f-trim thin" x="14" y="14" width="170" height="132" />
      <rect className="f-butter thin" x="34" y="32" width="130" height="96" />
      <circle className="f-rust bare" cx="126" cy="62" r="13" />
      <path className="f-sage thin" d="M34 98Q58 66 86 84Q112 60 164 92V128H34Z" />
      <path className="f-leaf thin" d="M34 112Q70 92 104 106Q134 98 164 112V128H34Z" />
      <path className="thin" d="M66 104V88M61 94L66 82L71 94ZM78 106V94M74 99L78 88L82 99Z" />
      <path className="glow bare" d="M34 32H76L34 92Z" opacity="0.6" />
    </g>
  );
}

/** A leafy plant in a pot, placed by the middle of the pot's base. */
export function Plant({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 -48Q-4 -84 -30 -108M0 -48Q0 -96 6 -138M0 -48Q8 -84 36 -100" />
      <path
        className="f-leaf thin"
        d="M-10 -70Q-50 -62 -62 -96Q-26 -106 -10 -70ZM-22 -100Q-58 -112 -54 -146Q-22 -136 -22 -100ZM4 -96Q-26 -124 -8 -166Q22 -134 4 -96ZM20 -92Q22 -132 58 -138Q58 -98 20 -92ZM12 -66Q34 -92 66 -78Q50 -46 12 -66Z"
      />
      <path
        className="leaf-line"
        d="M-14 -72L-50 -92M-24 -104L-46 -136M4 -102L-4 -150M24 -96L50 -128M18 -66L54 -76"
      />
      <path className="f-rust" d="M-28 -48H28L20 0H-20Z" />
      <path className="f-rust" d="M-33 -58H33V-44H-33Z" />
      <path className="shade bare" d="M10 -43H27L20 -1H8Z" />
    </g>
  );
}

/** A low cupboard at the left of the room, with a lamp and books on it. */
export function Sideboard() {
  return (
    <g>
      <path className="shade bare" d="M20 524H214L236 512H40Z" />
      <path className="f-ink" d="M168 478H184L180 526H172ZM22 478H38L34 526H26Z" />
      <path className="f-oak-dark" d="M10 336H196V480H10Z" />
      <path className="thin" d="M22 352H92V466H22ZM104 352H182V466H104Z" />
      <path className="seam" d="M22 372Q56 380 92 370M22 404Q56 396 92 406M22 440Q56 448 92 438" />
      <path className="seam" d="M104 376Q146 384 182 374M104 412Q140 404 182 414M104 444H182" />
      <circle className="f-lamp thin" cx="80" cy="408" r="5" />
      <circle className="f-lamp thin" cx="114" cy="408" r="5" />
      <path className="f-oak-dark" d="M2 322H204V338H2Z" />
      <path className="f-slate" d="M52 322Q24 288 58 252H88Q122 288 94 322Z" />
      <path className="seam-light" d="M54 306Q44 286 60 264" />
      <path className="f-steel thin" d="M66 252V236H80V252Z" />
      <path className="f-linen" d="M30 238L50 134H96L116 238Z" />
      <path className="seam" d="M58 142L46 230M73 142V230M88 142L100 230" />
      <path className="light bare" d="M34 234L52 138H94L112 234Z" />
      <path className="f-rust thin" d="M130 306H192V322H130Z" />
      <path className="f-butter thin" d="M136 292H186V306H136Z" />
      <path className="f-sky thin" d="M132 280H178V292H132Z" />
      <path className="thin" d="M138 306V322M180 292V306" />
    </g>
  );
}

/** A curtained window, placed by the middle of its curtain rod. */
export function CurtainWindow({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="f-trim" d="M-80 14H80V258H-80Z" />
      <path className="f-sky thin" d="M-66 28H66V244H-66Z" />
      <path className="f-leaf bare" d="M-65 243V168Q-34 142 -4 164Q26 138 65 156V243Z" />
      <path className="glow bare" d="M-40 29H22L-65 168V80Z" />
      <path className="thin" d="M0 28V244M-66 132H66" />
      <path className="f-trim" d="M-90 254H90V270H-90Z" />
      {[1, -1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path className="f-linen" d="M96 2H38Q42 112 66 172Q54 242 58 326H100Q90 162 96 2Z" />
          <path className="seam" d="M54 8Q58 112 78 172M74 8V322" />
        </g>
      ))}
      <path d="M-108 0H108" />
      <circle className="f-ink bare" cx="-110" r="6" />
      <circle className="f-ink bare" cx="110" r="6" />
    </g>
  );
}

/** A shut door in its frame, 200 units wide. `x` is its middle, `top` and `floor` its ends. */
export function PlainDoor({ x, top = 66, floor = 486, paint = 'f-oak' }) {
  const middle = top + (floor - top) * 0.56;
  const panels = [-58, 8]
    .map(
      (left) =>
        `M${left} ${top + 44}h50V${middle - 14}h-50ZM${left} ${middle + 14}h50V${floor - 28}h-50Z`
    )
    .join('');
  return (
    <g transform={`translate(${x} 0)`}>
      <path className="f-trim" d={`M-100 ${floor}V${top}H100V${floor}Z`} />
      <path className="thin" d={`M-92 ${floor}V${top + 8}H92V${floor}`} />
      <path className={paint} d={`M-76 ${floor}V${top + 24}H76V${floor}Z`} />
      <path className="shade bare" d={`M-76 ${floor}V${top + 24}H76v8H-68V${floor}Z`} />
      <path className="thin" d={panels} />
      <circle className="f-lamp" cx="62" cy={middle} r="8" />
      <path className="f-trim" d={`M-108 ${top - 12}H108V${top + 4}H-108Z`} />
    </g>
  );
}

const SPINES = [
  ['f-rust', 0, 16, 56],
  ['f-butter', 16, 13, 48],
  ['f-sky', 29, 18, 62],
  ['f-clay', 47, 12, 52],
  ['f-sage', 59, 16, 58],
];

/** A tall open bookcase, placed by the middle of its foot. */
export function Bookcase({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="shade bare" d="M-84 0H104L84 -12H-80Z" />
      <path className="f-oak-dark" d="M-88 -340H88V0H-88Z" />
      <path className="dusk bare" d="M-74 -326H74V-20H-74Z" />
      <path className="thin" d="M-74 -326H74V-20H-74Z" />
      {[-236, -128, -20].map((shelf, row) => (
        <g key={shelf} transform={`translate(${row === 1 ? -14 : -68} ${shelf})`}>
          {SPINES.map(([paint, left, width, height]) => (
            <path key={left} className={`${paint} thin`} d={`M${left} 0v${-height}h${width}V0Z`} />
          ))}
        </g>
      ))}
      <path className="f-oak" d="M-74 -236H74V-226H-74ZM-74 -128H74V-118H-74Z" />
      <path className="f-trim thin" d="M26 -236Q12 -256 28 -276H46Q62 -256 48 -236Z" />
      <path className="f-lamp thin" d="M-62 -128V-158H-28V-128Z" />
      <path className="f-linen thin" d="M20 -20V-66H66V-20ZM36 -50H50V-42H36Z" />
      <path className="f-oak-dark" d="M-96 -352H96V-338H-96Z" />
    </g>
  );
}
