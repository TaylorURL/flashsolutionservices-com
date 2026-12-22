import '../../styles/House.css';

const TILE = 960;

function FarHouse({ x, width, wall, roof, gable = false, chimney, lit = [] }) {
  const top = -wall;
  const peak = top - roof;
  const inset = gable ? width / 2 : roof * 1.1;
  return (
    <g transform={`translate(${x} 150)`}>
      {chimney && <path className="f-far-roof" d={`M${chimney} ${peak - 8}h14V${top}h-14Z`} />}
      <path className="f-far-wall" d={`M6 ${top}H${width - 6}V4H6Z`} />
      <path
        className="f-far-roof"
        d={`M-4 ${top}L${inset} ${peak}H${width - inset}L${width + 4} ${top}Z`}
      />
      {lit.map(([left, up, on]) => (
        <path
          key={left + ' ' + up}
          className={on ? 'f-far-lit' : 'f-far-glass'}
          d={`M${left} ${-up}h15v18h-15ZM${left + 7.5} ${-up}v18`}
        />
      ))}
    </g>
  );
}

/**
 * The neighbors' roofs and trees along the horizon, repeated past both edges of the page.
 * It is 150 units high, and `name` keeps its pattern apart from another skyline on the same page.
 */
export default function Skyline({ name }) {
  const pattern = `skyline-${name}`;
  return (
    <>
      <defs>
        <pattern id={pattern} width={TILE} height="150" patternUnits="userSpaceOnUse">
          <g className="far">
            <path
              className="f-far-tree"
              d="M-4 160V104Q14 88 34 98Q48 76 74 88Q92 70 114 84Q136 70 154 90Q182 80 196 100Q214 84 236 94Q250 74 276 82Q296 60 322 76Q346 66 358 88Q384 80 400 98Q424 82 444 92Q462 66 492 78Q512 62 534 80Q562 72 574 94Q600 84 616 98Q640 78 662 88Q684 68 708 82Q732 72 746 92Q772 82 790 98Q812 80 834 90Q852 72 878 84Q900 76 914 94Q940 86 964 104V160Z"
            />
            <FarHouse
              x={36}
              width={128}
              wall={50}
              roof={44}
              gable
              lit={[
                [30, 40, true],
                [82, 40, false],
              ]}
            />
            <FarHouse
              x={214}
              width={190}
              wall={44}
              roof={38}
              chimney={122}
              lit={[
                [28, 34, false],
                [82, 34, true],
                [140, 34, true],
              ]}
            />
            <FarHouse
              x={470}
              width={122}
              wall={78}
              roof={42}
              gable
              chimney={86}
              lit={[
                [26, 66, true],
                [80, 66, false],
                [26, 34, false],
                [80, 34, true],
              ]}
            />
            <FarHouse
              x={690}
              width={206}
              wall={42}
              roof={34}
              chimney={40}
              lit={[
                [30, 32, true],
                [92, 32, false],
                [154, 32, true],
              ]}
            />
            <path
              className="f-far-tree"
              d="M168 160V118Q160 92 178 78Q200 66 210 88Q226 102 212 122V160ZM424 160V112Q412 84 434 70Q458 58 466 84Q480 102 464 120V160ZM618 160V120Q604 96 626 80Q650 70 660 92Q676 106 662 124V160ZM918 160V114Q908 92 926 78Q946 72 952 92Q960 104 952 118V160Z"
            />
          </g>
        </pattern>
      </defs>
      <rect
        className="bare"
        fill={`url(#${pattern})`}
        x={-4 * TILE}
        width={9 * TILE}
        // A pattern's last row bleeds into its first, so the top row is left out.
        y="1"
        height="149"
      />
    </>
  );
}
