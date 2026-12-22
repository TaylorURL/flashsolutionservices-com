import { Hammer, Screwdriver, TapeMeasure } from '../../../components/tools/Tools';

/** Tools on their hooks, over a bench with a flashlight, a tape measure and a mug. */
export default function PegboardTools({ className }) {
  return (
    <div className={className}>
      <svg className="house-art !h-auto" viewBox="0 0 640 300" aria-hidden="true">
        <path d="M52 34V22H64M176 34V22H188M300 34V22H312" />
        <Hammer x={62} y={34} />
        <Screwdriver x={178} y={72} turn={90} />
        <g>
          <path className="f-lumber" d="M300 34H324V56L470 178V202H300Z" />
          <path className="f-mint" d="M322 98L404 168V180H322Z" />
          <path
            className="thin"
            d="M300 60h9M300 80h14M300 100h9M300 120h14M300 140h9M300 160h14M300 180h9M330 202v-9M350 202v-13M370 202v-9M390 202v-13M410 202v-9M430 202v-13M450 202v-9"
          />
        </g>
        <path
          className="f-slate-dark"
          d="M196 246L228 256V294L196 300ZM228 258H342Q350 258 350 266V284Q350 292 342 292H228Z"
        />
        <path className="f-rust thin" d="M262 253H288V259H262Z" />
        <path className="sheen-line" d="M240 266H336" />

        <TapeMeasure x={440} y={300} />

        <g transform="translate(0 24)">
          <path className="f-trim" d="M556 206H616V262Q616 276 602 276H570Q556 276 556 262Z" />
          <path d="M616 218Q636 218 636 236T616 254" />
          <path className="f-rust bare" d="M557 226H615V238H557Z" />
          <path className="thin" d="M574 196Q568 186 576 176M594 196Q588 186 596 176" />
        </g>
      </svg>
    </div>
  );
}
