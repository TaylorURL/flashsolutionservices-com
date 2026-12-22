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
