import { Carton, Drill, PaintCan } from '../../../components/tools/Tools';

function Shelf({ y }) {
  return (
    <>
      <path className="shade bare" d={`M356 ${y + 14}H640V${y + 26}H356Z`} />
      <path
        className="f-steel"
        d={`M384 ${y + 12}V${y + 50}L416 ${y + 12}ZM586 ${y + 12}V${y + 50}L618 ${y + 12}Z`}
      />
      <path className="f-oak" d={`M350 ${y}H646V${y + 14}H350Z`} />
    </>
  );
}

function Pile() {
  return (
    <>
      <path className="shade bare" d="M330 560H700V574H318Z" />
      <path className="f-oak" d="M350 556L560 330L572 342L366 566Z" />
      <Carton x={468} y={562} width={150} height={92} />
      <Carton x={490} y={470} width={110} height={70} />
      <Carton x={338} y={566} width={118} height={74} />
      <PaintCan x={398} y={490} paint="f-rust" />
    </>
  );
}

function Stocked() {
  return (
    <>
      <Shelf y={206} />
      <Shelf y={346} />
      <Carton x={370} y={206} width={104} height={74} />
      <Carton x={492} y={206} width={130} height={54} />
      <PaintCan x={410} y={342} paint="f-rust" />
      <Drill x={530} y={346} />
      <path className="shade bare" d="M440 562H640V574H430Z" />
      <Carton x={450} y={564} width={150} height={92} />
    </>
  );
}

/** A rake and a coiled hose on their hooks at the right end of the wall. */
function YardTools() {
  return (
    <g transform="translate(-20 0)">
      <path className="f-steel" d="M690 120h18v14h-18ZM742 188h36v14h-36Z" />
      <path className="f-oak" d="M694 128H704V420H694Z" />
      <path className="f-steel" d="M694 418H704L742 470L734 474L699 432L664 474L656 470Z" />
      <path d="M682 442L676 476M699 432V480M716 442L722 476" />
      <circle className="hose" cx="760" cy="252" r="46" />
      <circle className="hose-shine" cx="760" cy="252" r="46" />
      <path className="hose" d="M742 294Q730 350 762 372" />
      <path className="hose-shine" d="M742 294Q730 350 762 372" />
      <path className="f-lamp" d="M754 364L776 372L770 390L750 382Z" />
    </g>
  );
}

const PANELS = [128, 224, 320, 416];

/** A garage with its things in a pile, or up on two new shelves. */
export default function GarageScene({ fixed }) {
  return (
    <div className="scene-frame h-full w-full">
      <svg
        className="house-art scene-art"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMinYMid slice"
        aria-hidden="true"
      >
        <path className="f-plaster bare" d="M0 0H800V512H0Z" />
        <path className="glow bare" d="M520 0H800V210L650 512H330Z" opacity="0.4" />
        <path className="f-stone bare" d="M0 512H800V600H0Z" />
        <path d="M0 512H800" />
        <path className="seam" d="M60 512L-20 600M420 512L440 600M730 512L820 600" />
        <path className="f-trim" d="M-10 96H312V512H288V120H-10Z" />
        <path className="f-sage" d="M-10 120H288V512H-10Z" />
        {PANELS.map((y, index) => (
          <g key={y}>
            <path className="thin" d={`M-10 ${y + 94}H288`} />
            <path
              className={index ? 'f-sage thin' : 'f-sky'}
              d={`M18 ${y + 14}H136V${y + 78}H18ZM156 ${y + 14}H270V${y + 78}H156Z`}
            />
          </g>
        ))}
        <path className="glow bare" d="M34 142H68L44 206H18V184ZM172 142H206L182 206H156V184Z" />
        <path className="f-steel" d="M126 484H164V496H126Z" />
        <path className="f-ink" d="M-10 504H288V514H-10Z" />
        <path className="f-lamp" d="M430 24H570L586 46H414Z" />
        <path d="M470 0V24M530 0V24" />
        <YardTools />
        {fixed ? <Stocked /> : <Pile />}
      </svg>
    </div>
  );
}
