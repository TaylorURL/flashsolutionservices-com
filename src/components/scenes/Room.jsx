const WIDTH = 800;
const BOTTOM = 600;
const MIDDLE = WIDTH / 2;
const SPREAD = 1.45;
const BOARD = 74;

const BOARDS = Array.from({ length: 13 }, (_, index) => MIDDLE + (index - 6) * BOARD - 20);

/**
 * A wall, its baseboard and a wood floor, filling the whole scene. `horizon` is where wall meets floor.
 * `paint` and `floor` are fill classes.
 */
export default function Room({ paint, floor = 'f-oak', horizon = 486 }) {
  const drop = BOTTOM - horizon;
  const at = (x, share) =>
    `${(MIDDLE + (x - MIDDLE) * (1 + (SPREAD - 1) * share)).toFixed(0)} ${(horizon + drop * share).toFixed(0)}`;
  const joint = (x, index) => {
    const share = [0.62, 0.24, 0.82, 0.42][index % 4];
    return `M${at(x, share)}L${at(x + BOARD, share)}`;
  };

  return (
    <g>
      <path className={`${paint} bare`} d={`M0 0H${WIDTH}V${horizon}H0Z`} />
      <path className="glow bare" d="M452 0H800V130L690 404H290Z" opacity="0.4" />
      <path className={`${floor} bare`} d={`M0 ${horizon}H${WIDTH}V${BOTTOM}H0Z`} />
      <path className="seam" d={BOARDS.map((x) => `M${at(x, 0)}L${at(x, 1)}`).join('')} />
      <path className="seam" d={BOARDS.map(joint).join('')} />
      <path className="shade bare" d={`M0 ${horizon}H${WIDTH}v9H0Z`} />
      <path className="f-trim" d={`M-6 ${horizon - 58}H806V${horizon}H-6Z`} />
      <path className="thin" d={`M0 ${horizon - 48}H${WIDTH}`} />
      <path className="seam" d={`M0 ${horizon - 12}H${WIDTH}`} />
    </g>
  );
}
