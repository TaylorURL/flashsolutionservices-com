import { Carton, Drill, PaintCan } from '../../../components/tools/Tools';

function Shelf({ y }) {
  return (
    <>
      <path className="shade bare" d={`M274 ${y + 14}H456V${y + 26}H274Z`} />
      <path
        className="f-steel"
        d={`M290 ${y + 12}V${y + 50}L322 ${y + 12}ZM410 ${y + 12}V${y + 50}L442 ${y + 12}Z`}
      />
      <path className="f-oak" d={`M268 ${y}H460V${y + 14}H268Z`} />
    </>
  );
}

function Pile() {
  return (
    <>
      <path className="shade bare" d="M256 560H560V574H246Z" />
      <path className="f-oak" d="M270 556L470 330L482 342L286 566Z" />
      <Carton x={382} y={562} width={140} height={92} />
      <Carton x={382} y={470} width={92} height={66} />
      <Carton x={262} y={566} width={112} height={74} />
      <PaintCan x={318} y={490} paint="f-rust" />
    </>
  );
}

function Stocked() {
  return (
    <>
      <Shelf y={206} />
      <Shelf y={346} />
      <Carton x={280} y={206} width={80} height={74} />
      <Carton x={370} y={206} width={78} height={54} />
      <PaintCan x={306} y={342} paint="f-rust" />
      <Drill x={390} y={346} />
      <path className="shade bare" d="M290 562H480V574H280Z" />
      <Carton x={300} y={564} width={140} height={92} />
    </>
  );
}

/** A rake and a coiled hose on their hooks, close enough to the door to stay in view in a narrow frame. */
function YardTools() {
  return (
    <>
      <g transform="translate(-196 -40)">
        <path className="f-steel" d="M690 120h18v14h-18Z" />
        <path className="f-oak" d="M694 128H704V420H694Z" />
        <path className="f-steel" d="M694 418H704L742 470L734 474L699 432L664 474L656 470Z" />
        <path d="M682 442L676 476M699 432V480M716 442L722 476" />
      </g>
      <path className="f-steel" d="M542 178h32v14h-32Z" />
      <circle className="hose" cx="558" cy="232" r="36" />
      <circle className="hose-shine" cx="558" cy="232" r="36" />
      <path className="hose" d="M546 266Q536 320 562 342" />
      <path className="hose-shine" d="M546 266Q536 320 562 342" />
      <path className="f-lamp" d="M554 334L576 342L570 360L550 352Z" />
    </>
  );
}

function StepLadder() {
  return (
    <>
      <path className="shade bare" d="M654 532H790L776 544H640Z" />
      <path className="f-oak-dark" d="M690 236H700L684 516H672ZM736 236H746L762 516H750Z" />
      <path
        className="f-lumber"
        d="M682 276H754V288H682ZM677 330H759V342H677ZM672 384H764V396H672ZM667 438H769V450H667ZM662 490H774V502H662Z"
      />
      <path className="f-lumber" d="M676 232H690L662 536H646ZM746 232H760L790 536H774Z" />
      <path className="f-rust" d="M668 218H768V236H668Z" />
    </>
  );
}

const PANELS = [128, 224, 320, 416];

/** A garage with its things in a pile, or up on two new shelves. */
export default function GarageScene({ fixed }) {
  return (
    <div className="scene-frame garage-frame h-full w-full">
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
        <g transform="translate(-70 0)">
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
        </g>
        <path className="f-lamp" d="M430 24H570L586 46H414Z" />
        <path d="M470 0V24M530 0V24" />
        <YardTools />
        <StepLadder />
        {fixed ? <Stocked /> : <Pile />}
      </svg>
    </div>
  );
}
