const BOTTOM = 600;
const BOARD = 74;
/** Where the cross joints fall, as a share of the way from the wall to the front edge. */
const JOINTS = [0.62, 0.24, 0.82, 0.42];

/** How far from the middle line a board seam has moved by the front edge, as a multiple of where it began. */
const SPREAD = 1.45;

/**
 * The baseboard and wood floor of every room, `width` units wide from `x`. Boards fan out from the middle of the width.
 * It runs from 58 units above `horizon`, the line where wall meets floor, down to 600. The svg around it needs the
 * classes `house-art scene-art` and cuts off the board ends at its sides.
 */
export default function SceneFloor({ width, x = 0, horizon = 486, floor = 'f-oak' }) {
  const end = x + width;
  const middle = x + width / 2;
  const drop = BOTTOM - horizon;
  const at = (from, share) =>
    `${(middle + (from - middle) * (1 + (SPREAD - 1) * share)).toFixed(0)} ${(horizon + drop * share).toFixed(0)}`;
  const half = Math.ceil(width / 2 / BOARD);
  const boards = Array.from({ length: half * 2 + 1 }, (_, index) => index - half);
  const start = (board) => middle + board * BOARD - 20;

  return (
    <g>
      <path className={`${floor} bare`} d={`M${x} ${horizon}H${end}V${BOTTOM}H${x}Z`} />
      <path
        className="seam"
        d={boards
          .map((board) => {
            const share = JOINTS[(((board + 2) % 4) + 4) % 4];
            return `M${at(start(board), 0)}L${at(start(board), 1)}M${at(start(board), share)}L${at(start(board + 1), share)}`;
          })
          .join('')}
      />
      <path className="shade bare" d={`M${x} ${horizon}H${end}v9H${x}Z`} />
      <path className="f-trim" d={`M${x - 6} ${horizon - 58}H${end + 6}V${horizon}H${x - 6}Z`} />
      <path className="thin" d={`M${x} ${horizon - 48}H${end}`} />
      <path className="seam" d={`M${x} ${horizon - 12}H${end}`} />
    </g>
  );
}
