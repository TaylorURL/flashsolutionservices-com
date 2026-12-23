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
              d="M184 160Q188 126 176 104L190 112L206 98Q196 120 196 160ZM140 104Q152 84 178 86Q204 76 226 88Q246 90 250 104Q222 110 196 106Q166 112 140 104ZM440 160Q444 118 430 92L446 102L464 86Q454 112 454 160ZM388 92Q404 70 434 72Q462 62 488 76Q508 78 512 92Q482 98 450 94Q414 100 388 92ZM634 160Q638 126 628 106L640 113L654 100Q646 122 646 160ZM596 106Q608 88 632 90Q656 82 676 92Q692 94 694 106Q670 111 646 108Q618 112 596 106Z"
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
