import { Plant } from './Furnishings';
import { Screwdriver } from '../tools/Tools';

const COUNTER = 462;

function CabinetDoor({ x, pull = 148 }) {
  return (
    <g transform={`translate(${x} 48)`}>
      <path className="f-sage" d="M0 0H172V268H0Z" />
      <path className="thin" d="M26 26H146V242H26Z" />
      <path className="shade bare" d="M26 26H146L137 35H35V233L26 242Z" />
      <path className="seam-light" d="M8 10V256M44 48V190" />
      <path className="f-steel" d={`M${pull} 196h11v46h-11Z`} />
      <path className="shade bare" d={`M${pull + 6} 197h5v44h-5Z`} />
    </g>
  );
}

function Hinge({ x, y }) {
  return (
    <g>
      <path className="f-steel thin" d={`M${x - 10} ${y}h20v26h-20Z`} />
      <path className="thin" d={`M${x} ${y}v26`} />
      <path
        className="f-ink bare"
        d={`M${x - 7} ${y + 5}h3v3h-3zM${x - 7} ${y + 18}h3v3h-3zM${x + 4} ${y + 5}h3v3h-3zM${x + 4} ${y + 18}h3v3h-3z`}
      />
    </g>
  );
}

function OpenCabinet() {
  return (
    <g>
      <path className="f-oak-dark" d="M314 48H486V316H314Z" />
      <path className="dusk bare" d="M314 48H486V64H330V316H314Z" />
      <path className="f-oak" d="M330 176H486V188H330Z" />
      <path className="f-oak" d="M330 304H486V316H330Z" />
      <path
        className="f-trim thin"
        d="M404 166H470V176H404ZM408 156H466V166H408ZM404 146H470V156H404Z"
      />
      <path className="f-rust thin" d="M420 118H456L450 146H426Z" />
      <path className="f-sky thin" d="M440 252H474V304H440Z" />
      <path className="thin" d="M474 264Q488 264 486 278T474 290" />
      <path className="f-butter thin" d="M408 236H434V304H408Z" />
      <path className="f-rust thin" d="M408 226H434V238H408Z" />
      <path className="f-steel thin" d="M478 60h8v24h-8Z" />

      <path className="shade bare" d="M330 58L488 118L402 374L240 312Z" />
      <g transform="rotate(20 318 48)">
        <CabinetDoor x={314} />
        <path className="f-steel thin" d="M304 276h20v26h-20Z" />
        <path className="f-ink bare" d="M308 281h4v4h-4zM308 293h4v4h-4zM317 281h4v4h-4z" />
      </g>
      <path className="f-steel thin" d="M306 58L324 54L330 78L312 84Z" />
      <path className="f-ink bare" d="M311 63h3v3h-3zM315 74h3v3h-3z" />
    </g>
  );
}

/** The fronts under the counter: where each starts and how wide it is. */
const FRONTS = [
  [-870, 200],
  [-650, 200],
  [-430, 200],
  [-210, 210],
  [20, 190],
  [230, 240],
  [490, 190],
  [1110, 210],
  [1340, 210],
  [1570, 210],
];

/** Counter runs on both sides of the fridge and the tall cupboard. */
const RUNS = [
  [-806, 700],
  [1092, 1606],
];

function Counter() {
  return (
    <g>
      {RUNS.map(([from, to]) => (
        <g key={from}>
          <path className="f-sage" d={`M${from} ${COUNTER + 20}H${to}V606H${from}Z`} />
          <path
            className="shade bare"
            d={`M${from} ${COUNTER + 20}H${to}V${COUNTER + 30}H${from}Z`}
          />
          <path className="f-oak" d={`M${from} ${COUNTER}H${to + 8}V${COUNTER + 20}H${from}Z`} />
        </g>
      ))}
      <path
        className="thin"
        d={FRONTS.map(
          ([x, width]) => `M${x} 500h${width}v52h${-width}ZM${x} 606V566h${width}V606`
        ).join('')}
      />
      <path
        className="f-steel thin"
        d={FRONTS.map(([x, width]) => `M${x + width / 2 - 21} 520h42v8h-42Z`).join('')}
      />
      <path
        className="seam"
        d={`M10 ${COUNTER + 8}Q120 ${COUNTER + 14} 260 ${COUNTER + 7}T520 ${COUNTER + 9}T700 ${COUNTER + 7}M-700 ${COUNTER + 8}Q-400 ${COUNTER + 14} -60 ${COUNTER + 8}M1110 ${COUNTER + 9}Q1300 ${COUNTER + 14} 1590 ${COUNTER + 7}`}
      />
    </g>
  );
}

function Splash() {
  const joints = [330, 363, 396, 429]
    .map((y, row) =>
      Array.from(
        { length: 41 },
        (_, index) => `M${index * 60 - 800 + (row % 2) * 30} ${y}v33`
      ).join('')
    )
    .join('');
  return (
    <g>
      <path className="f-tile bare" d={`M-806 330H1606V${COUNTER}H-806Z`} />
      <path className="thin" d="M-806 330H1606" />
      <path className="grout" d={`M-800 363H1600M-800 396H1600M-800 429H1600${joints}`} />
    </g>
  );
}

function Window() {
  return (
    <g>
      <path className="f-trim" d="M-66 52H96V306H-66Z" />
      <path className="f-sky thin" d="M-52 66H82V292H-52Z" />
      <path
        className="f-leaf bare"
        d="M-51 291V206Q-28 184 -4 206Q22 190 44 208Q62 188 81 200V291Z"
      />
      <path className="glow bare" d="M-20 67H48L-51 200V110Z" />
      <path className="thin" d="M-52 178H82M15 66V292" />
      <path className="f-linen" d="M-62 56H92V112Q76 124 60 112T28 112T-4 112T-36 112T-62 112Z" />
      <path className="seam" d="M-36 62V108M-4 62V108M28 62V108M60 62V108" />
      <path className="f-trim" d="M-76 302H106V318H-76Z" />
    </g>
  );
}

/** Two shut wall cupboards left of the window, a tall one past the fridge and an open shelf beyond it. */
function MoreCupboards() {
  return (
    <g>
      <path className="f-butter bare" d="M881 328H906V600H881Z" />
      <path className="shade bare" d="M-448 326H-84V340H-448Z" />
      <path className="f-sage" d="M-454 34H-96V326H-454Z" />
      <path className="f-sage" d="M-464 -6H-86V22L-96 36H-454L-464 22Z" />
      <path className="thin" d="M-464 22H-86" />
      <CabinetDoor x={-448} />
      <CabinetDoor x={-274} pull={13} />

      <path className="f-trim" d="M-392 420H-352V462H-392ZM-340 404H-300V462H-340Z" />
      <path className="f-oak" d="M-396 410H-348V422H-396ZM-344 394H-296V406H-344Z" />
      <Plant x={-160} y={462} scale={0.8} />

      <path className="f-sage" d="M906 34H1092V606H906Z" />
      <path className="f-sage" d="M896 -6H1102V22L1092 36H906L896 22Z" />
      <path className="thin" d="M896 22H1102M922 52H1076V330H922ZM922 352H1076V606M922 352V606" />
      <path className="seam" d="M946 76H1052V306H946ZM946 376H1052V606M946 376V606" />
      <path className="f-steel" d="M934 226H945V290H934ZM934 376H945V440H934Z" />

      <path className="shade bare" d="M1150 206H1350V220H1150Z" />
      <path className="f-trim thin" d="M1160 150H1200V190H1160ZM1290 158H1330V190H1290Z" />
      <path className="f-rust thin" d="M1222 130H1262V190H1222Z" />
      <path className="f-oak" d="M1140 190H1346V206H1140Z" />
    </g>
  );
}

function Kettle() {
  return (
    <g>
      <path
        className="f-rust"
        d="M572 458Q556 456 560 428Q566 392 610 390Q654 392 660 428Q664 456 648 458Z"
      />
      <path className="f-rust" d="M656 420L686 398L692 408L660 444Z" />
      <path d="M576 400Q580 348 610 348T644 400" />
      <path className="f-ink thin" d="M590 344H630V354H590Z" />
      <path className="f-rust thin" d="M590 392Q610 378 630 392Z" />
      <circle className="f-ink bare" cx="610" cy="380" r="5" />
      <path className="seam-light" d="M572 440Q572 412 590 404" />
    </g>
  );
}

function FruitBowl() {
  return (
    <g>
      <circle className="f-rust" cx="106" cy="412" r="17" />
      <circle className="f-lamp" cx="138" cy="406" r="18" />
      <circle className="f-leaf" cx="168" cy="414" r="16" />
      <path className="thin" d="M106 396L110 386M168 399L172 389" />
      <path className="f-trim" d="M72 420H202Q198 460 160 460H114Q76 460 72 420Z" />
      <path className="shade bare" d="M180 422H200Q194 458 160 459Q178 446 180 422Z" />
    </g>
  );
}

function Fridge() {
  return (
    <g>
      <path className="f-trim" d="M712 84Q712 72 724 72H868Q880 72 880 84V612H712Z" />
      <path d="M712 256H880" />
      <path className="f-steel thin" d="M728 176H738V240H728ZM728 274H738V360H728Z" />
      <path className="f-lamp thin" d="M762 120H818V176H762Z" />
      <path className="thin" d="M772 136H808M772 150H800" />
      <circle className="f-rust thin" cx="790" cy="120" r="5" />
      <path className="shade bare" d="M866 74H879V606H866Z" />
    </g>
  );
}

export default function CabinetScene({ fixed, wide }) {
  return (
    <>
      <path className="f-butter bare" d="M-800 0H1600V600H-800Z" />
      <path className="glow bare" d="M0 0H220L60 330H0Z" opacity="0.4" />
      <Splash />
      <Window />
      <path className="shade bare" d="M128 326H690V338H128Z" />
      <path className="f-sage" d="M128 34H672V326H128Z" />
      <path className="f-sage" d="M118 -6H682V22L672 36H128L118 22Z" />
      <path className="thin" d="M118 22H682" />
      <CabinetDoor x={134} />
      <Hinge x={134} y={74} />
      <Hinge x={134} y={264} />
      <CabinetDoor x={494} pull={13} />
      <Hinge x={666} y={74} />
      <Hinge x={666} y={264} />
      <Counter />
      {wide && <MoreCupboards />}
      <Fridge />
      <Kettle />
      <FruitBowl />
      {fixed ? (
        <>
          <CabinetDoor x={314} />
          <Hinge x={314} y={74} />
          <Hinge x={314} y={264} />
          <Screwdriver x={340} y={453} />
        </>
      ) : (
        <>
          <OpenCabinet />
          <path
            className="f-steel thin"
            d="M430 452H456L460 460H434ZM486 452L498 456L496 460L484 457ZM402 454L414 450L416 455L404 459Z"
          />
          <path className="f-steel thin" d="M520 460V450H528V460ZM517 446H531V450H517Z" />
        </>
      )}
    </>
  );
}
