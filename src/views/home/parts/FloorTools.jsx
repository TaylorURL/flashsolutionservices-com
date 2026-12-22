import Ground from '../../../components/grounds/Ground';
import Standing from '../../../components/grounds/Standing';
import { Level, PaintCan, Toolbox } from '../../../components/tools/Tools';

/** The floor under the pictures, with what is left out after they go up: one more to hang, the paint, a level and the toolbox. */
export default function FloorTools() {
  return (
    <Ground className="mt-40 lg:mt-56">
      <div className="page relative h-full">
        <Standing box="0 0 336 200" className="left-gutter h-[8.5rem] lg:h-[13rem]">
          <path className="shade bare" d="M10 188H190L178 200H0Z" />
          <path className="f-oak" d="M22 16L150 4L166 182L38 194Z" />
          <path className="f-trim thin" d="M34 26L140 16L154 172L48 182Z" />
          <path className="f-sky thin" d="M48 40L128 32L140 160L60 168Z" />
          <circle className="f-lamp thin" cx="106" cy="62" r="11" />
          <path className="f-leaf thin" d="M56 128Q74 104 94 118Q114 96 137 116L140 160L60 168Z" />
          <PaintCan x={246} y={192} paint="f-mint" />
        </Standing>
        <Standing
          box="0 0 304 200"
          className="right-gutter h-[8.5rem] max-sm:h-[6.5rem] lg:h-[13rem]"
        >
          <g transform="translate(60 98) rotate(-81)">
            <Level x={0} y={12} />
          </g>
          <g transform="translate(194 194) scale(1.35)">
            <Toolbox x={0} y={0} />
          </g>
        </Standing>
      </div>
    </Ground>
  );
}
