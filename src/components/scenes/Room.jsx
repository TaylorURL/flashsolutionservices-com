import SceneFloor from './SceneFloor';

const LEFT = -800;
const WIDTH = 2400;

/**
 * A wall, its baseboard and a wood floor. It runs one scene past each side, so a wide frame never finds its end.
 * `horizon` is where wall meets floor. `paint` and `floor` are fill classes.
 */
export default function Room({ paint, floor, horizon = 486 }) {
  return (
    <g>
      <path className={`${paint} bare`} d={`M${LEFT} 0h${WIDTH}V${horizon}h${-WIDTH}Z`} />
      <path
        className="glow bare"
        d="M452 0H852L690 404H290ZM-368 0H-88L-250 404H-530ZM1272 0H1552L1390 404H1110Z"
        opacity="0.4"
      />
      <SceneFloor x={LEFT} width={WIDTH} horizon={horizon} floor={floor} />
    </g>
  );
}
