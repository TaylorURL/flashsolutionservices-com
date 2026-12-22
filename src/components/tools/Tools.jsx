/** An open paint can with its brush laid across, placed by the middle of its base. */
export function PaintCan({ x, y, paint }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="shade bare" d="M-44 0Q20 14 86 0L70 -10H-40Z" />
      <path className="thin" d="M-40 -66Q-58 -8 0 -14T40 -66" />
      <path className="f-steel" d="M-40 -72V-6Q0 10 40 -6V-72Z" />
      <path className="f-linen thin" d="M-40 -54Q0 -40 40 -54V-18Q0 -4 -40 -18Z" />
      <path className={`${paint} thin`} d="M-22 -40Q0 -34 22 -40V-22Q0 -16 -22 -22Z" />
      <ellipse className="f-steel" cy="-72" rx="40" ry="11" />
      <ellipse className={`${paint} thin`} cy="-71" rx="33" ry="7.5" />
      <path className={`${paint} thin`} d="M22 -64Q26 -40 30 -44T34 -67Z" />
      <g transform="translate(-6 -84) rotate(-7)">
        <path className={`${paint} thin`} d="M-54 -9Q-62 0 -52 9L-26 11V-11Z" />
        <path className="f-steel thin" d="M-27 -12H-8V12H-27Z" />
        <path className="f-oak" d="M-8 -11Q14 -9 26 -5T66 -7Q74 0 66 7T26 5T-8 11Z" />
        <circle className="f-ink bare" cx="60" r="2.4" />
      </g>
    </g>
  );
}

/** A spirit level lying flat, placed by the middle of its bottom edge. */
export function Level({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="f-lamp" d="M-96 -24H96V0H-96Z" />
      <path className="thin" d="M-96 -18H96M-96 -6H96" />
      <path className="f-ink bare" d="M-96 -24h9v24h-9ZM87 -24h9v24h-9Z" />
      <rect className="f-sky thin" x="-20" y="-19" width="40" height="13" rx="5" />
      <path className="thin" d="M-9 -19V-6M9 -19V-6" />
      <ellipse className="f-trim thin" cy="-13" rx="6.5" ry="3.6" />
      <circle className="f-sky thin" cx="-60" cy="-12" r="6" />
      <circle className="f-sky thin" cx="60" cy="-12" r="6" />
    </g>
  );
}

/** A cordless drill standing on its battery, placed by the middle of the battery's base. */
export function Drill({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="shade bare" d="M-34 0H70L56 7H-26Z" />
      <path className="f-steel thin" d="M52 -86H86L90 -83L86 -80H52Z" />
      <path className="f-slate-dark" d="M36 -95L56 -90V-76L36 -71Z" />
      <path className="f-slate" d="M-12 -74H18L12 -20H-16Z" />
      <path className="f-lamp" d="M-32 -92Q-34 -102 -22 -102H36V-64H-18Q-32 -64 -32 -76Z" />
      <path className="thin" d="M-22 -92V-76M-15 -92V-76M-8 -92V-76M24 -102V-64" />
      <path className="f-rust thin" d="M17 -62L24 -58L18 -44H14Z" />
      <path className="f-slate-dark" d="M-32 -22H24V0H-32Z" />
      <path className="seam-light" d="M-24 -11H14" />
    </g>
  );
}

/** A screwdriver lying down, placed by the middle of its handle. */
export function Screwdriver({ x, y, turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path className="f-steel thin" d="M30 -3.5H104L112 -2V2L104 3.5H30Z" />
      <path className="f-rust" d="M-38 -9Q-44 0 -38 9Q-10 13 20 9L32 5V-5L20 -9Q-10 -13 -38 -9Z" />
      <path className="thin" d="M-30 -3H14M-30 4H14" />
    </g>
  );
}

/** A caulk gun lying on its side with its tip to the left, placed by the middle of its tube. */
export function CaulkGun({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="f-steel thin" d="M70 -4H176V4H70ZM172 -4V-24H180V4H172Z" />
      <path className="f-trim" d="M-98 -9L-146 -3.5V3.5L-98 9Z" />
      <path className="f-trim" d="M-98 -17H70V17H-98Z" />
      <path className="f-tile thin" d="M-60 -17H32V17H-60Z" />
      <path className="f-leaf thin" d="M-60 -17H-40V17H-60Z" />
      <path className="thin" d="M-28 -6H20M-28 4H8" />
      <path className="f-rust" d="M-104 17H76V24H-104ZM-104 -20H-95V24H-104Z" />
      <path className="f-rust" d="M68 -21H94V26L118 72L102 80L74 32Q68 26 68 18Z" />
      <path className="f-steel" d="M90 14H100L142 62L132 70L92 28Z" />
    </g>
  );
}

/** A closed toolbox, placed by the middle of its base. */
export function Toolbox({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="shade bare" d="M-74 0H98L82 -12H-70Z" />
      <path
        className="f-slate-dark"
        d="M-32 -88V-108Q-32 -116 -24 -116H24Q32 -116 32 -108V-88H20V-104H-20V-88Z"
      />
      <path className="f-rust" d="M-72 -66L-54 -90H54L72 -66V0H-72Z" />
      <path className="thin" d="M-72 -58H72" />
      <path className="f-steel" d="M-46 -68H-26V-44H-46ZM26 -68H46V-44H26Z" />
      <path className="shade bare" d="M-71 -20H71V-1H-71Z" />
      <path className="seam-light" d="M-60 -48V-28M-46 -80H46" />
    </g>
  );
}

/** A hammer hanging head up, placed by the middle of its head's top. */
export function Hammer({ x, y, turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path className="f-oak" d="M-8 28H8L12 156Q0 164 -12 156Z" />
      <path className="f-steel" d="M-28 0H18Q36 0 44 18L38 22Q28 14 18 18V28H-18V22H-28Z" />
      <path className="seam" d="M-3 46L-5 146M4 46L6 146" />
    </g>
  );
}

/** A tape measure with a little of its tape pulled out to the right, placed by the middle of its case's base. */
export function TapeMeasure({ x, y }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="shade bare" d="M-38 0H106L92 9H-30Z" />
      <path className="f-lamp" d="M40 -10H94V0H40Z" />
      <path className="thin" d="M50 -10v5M60 -10v5M70 -10v5M80 -10v5" />
      <path className="f-rust" d="M-42 0V-64Q-42 -80 -26 -80H16Q40 -80 40 -56V0Z" />
      <circle className="f-slate-dark" cx="-2" cy="-40" r="24" />
      <circle className="f-steel thin" cx="-2" cy="-40" r="15" />
      <path className="f-steel" d="M92 -14H100V4H92Z" />
    </g>
  );
}

/** A taped cardboard box, placed by its bottom left corner. */
export function Carton({ x, y, width, height }) {
  const middle = width / 2 - 9;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="f-card" d={`M0 0H${width}V${-height}H0Z`} />
      <path className="f-card-tape thin" d={`M${middle} ${-height}h18v26h-18Z`} />
      <path className="thin" d="M12 -14h22M12 -22h14" />
    </g>
  );
}
