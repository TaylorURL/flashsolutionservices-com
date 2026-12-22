const BACK_TOP = 16;
const BACK_BOTTOM = 178;
const FRONT_BOTTOM = 220;

/** One room seen from its missing front wall. `paint` and `floor` are fill classes. */
export default function RoomShell({ left, right, inset, paint, floor, boards }) {
  const backLeft = left + inset;
  const backRight = right - inset;
  const seams = Array.from({ length: boards - 1 }, (_, index) => {
    const share = (index + 1) / boards;
    const back = (backLeft + share * (backRight - backLeft)).toFixed(1);
    const front = (left + share * (right - left)).toFixed(1);
    return `M${back} ${BACK_BOTTOM}L${front} ${FRONT_BOTTOM}`;
  }).join('');
  const side = (edge, back) =>
    `M${edge} 0L${back} ${BACK_TOP}V${BACK_BOTTOM}L${edge} ${FRONT_BOTTOM}Z`;
  const baseboard = (edge, back) => `M${edge} 208L${back} 169V${BACK_BOTTOM}L${edge} 220Z`;

  return (
    <g>
      <path className={`${paint} bare`} d={`M${left} 0H${right}V220H${left}Z`} />
      <path className="shade bare" d={side(left, backLeft) + side(right, backRight)} />
      <path className="glow bare" d={`M${left} 0H${right}L${backRight} ${BACK_TOP}H${backLeft}Z`} />
      <path
        className={floor}
        d={`M${backLeft} ${BACK_BOTTOM}H${backRight}L${right} ${FRONT_BOTTOM}H${left}Z`}
      />
      <path className="seam" d={seams} />
      <path
        className="f-trim thin"
        d={
          baseboard(left, backLeft) +
          baseboard(right, backRight) +
          `M${backLeft} 169H${backRight}V${BACK_BOTTOM}H${backLeft}Z`
        }
      />
      <path
        className="thin"
        d={`M${left} 0L${backLeft} ${BACK_TOP}H${backRight}L${right} 0M${backLeft} ${BACK_TOP}V169M${backRight} ${BACK_TOP}V169`}
      />
    </g>
  );
}
