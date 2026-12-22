import { Drill, PaintCan } from '../../../components/scenes/Tools';

function Box({ x, y, width, height }) {
  const middle = width / 2 - 9;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="f-card" d={`M0 0H${width}V${-height}H0Z`} />
      <path className="f-card-tape thin" d={`M${middle} ${-height}h18v26h-18Z`} />
      <path className="thin" d={`M12 -14h22M12 -22h14`} />
    </g>
  );
}

function Shelf({ y }) {
  return (
    <>
      <path className="shade bare" d={`M476 ${y + 14}H770V${y + 26}H476Z`} />
      <path
        className="f-steel"
        d={`M508 ${y + 12}V${y + 50}L540 ${y + 12}ZM712 ${y + 12}V${y + 50}L744 ${y + 12}Z`}
      />
      <path className="f-oak" d={`M470 ${y}H776V${y + 14}H470Z`} />
    </>
  );
}

function Pile() {
  return (
    <>
      <path className="shade bare" d="M452 560H800V574H440Z" />
      <path className="f-oak" d="M470 556L742 300L754 312L486 566Z" />
      <Box x={600} y={562} width={150} height={92} />
      <Box x={622} y={470} width={110} height={70} />
      <Box x={470} y={566} width={118} height={74} />
      <PaintCan x={530} y={490} paint="f-rust" />
    </>
  );
}

function Stocked() {
  return (
    <>
      <Shelf y={206} />
      <Shelf y={346} />
      <Box x={490} y={206} width={104} height={74} />
      <Box x={612} y={206} width={140} height={54} />
      <PaintCan x={540} y={342} paint="f-rust" />
      <Drill x={664} y={346} />
      <path className="shade bare" d="M560 562H760V574H550Z" />
      <Box x={570} y={564} width={150} height={92} />
    </>
  );
}

/** A garage with its things in a pile, or up on two new shelves. */
export default function GarageScene({ fixed }) {
  const panels = [128, 224, 320, 416];
  return (
    <div className="scene-frame h-full w-full">
      <svg
        className="house-art scene-art"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <path className="f-plaster bare" d="M0 0H800V512H0Z" />
        <path className="glow bare" d="M520 0H800V210L650 512H330Z" opacity="0.4" />
        <path className="f-stone bare" d="M0 512H800V600H0Z" />
        <path d="M0 512H800" />
        <path className="seam" d="M60 512L-20 600M420 512L440 600M730 512L820 600" />
        <path className="f-trim" d="M-10 96H420V512H396V120H-10Z" />
        <path className="f-sage" d="M-10 120H396V512H-10Z" />
        {panels.map((y) => (
          <g key={y}>
            <path className="thin" d={`M-10 ${y + 94}H396`} />
            <path
              className={y === 128 ? 'f-sky' : 'f-sage thin'}
              d={`M18 ${y + 14}H122V${y + 78}H18ZM146 ${y + 14}H250V${y + 78}H146ZM274 ${y + 14}H378V${y + 78}H274Z`}
            />
          </g>
        ))}
        <path
          className="glow bare"
          d="M30 142H62L40 206H18V178ZM158 142H190L168 206H146V178ZM286 142H318L296 206H274V178Z"
        />
        <path className="f-steel" d="M180 484H216V496H180Z" />
        <path className="f-ink" d="M-10 504H396V514H-10Z" />
        <path className="f-lamp" d="M560 24H700L716 46H544Z" />
        <path d="M600 0V24M660 0V24" />
        {fixed ? <Stocked /> : <Pile />}
      </svg>
    </div>
  );
}
