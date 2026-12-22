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

/** A low cupboard against the left edge, with a lamp and books on it. */
export function Sideboard() {
  return (
    <g>
      <path className="shade bare" d="M-10 524H214L236 512H190Z" />
      <path className="f-ink" d="M168 478H184L180 526H172Z" />
      <path className="f-oak-dark" d="M-10 336H196V480H-10Z" />
      <path className="thin" d="M-10 352H90V466H-10M104 352H182V466H104Z" />
      <path className="seam" d="M0 372Q46 380 90 370M0 404Q40 396 90 406M0 440Q50 448 90 438" />
      <path className="seam" d="M104 376Q146 384 182 374M104 412Q140 404 182 414M104 444H182" />
      <circle className="f-lamp thin" cx="80" cy="408" r="5" />
      <circle className="f-lamp thin" cx="114" cy="408" r="5" />
      <path className="f-oak-dark" d="M-10 322H206V338H-10Z" />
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
