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

function Counter() {
  return (
    <g>
      <path className="f-sage" d={`M-6 ${COUNTER + 20}H700V606H-6Z`} />
      <path
        className="thin"
        d="M20 500H210V552H20ZM230 500H470V552H230ZM490 500H680V552H490ZM20 566H210V606M20 566V606M230 606V566H470V606M490 606V566H680V606"
      />
      <path
        className="f-steel thin"
        d="M94 520H136V528H94ZM330 520H372V528H330ZM564 520H606V528H564Z"
      />
      <path className="shade bare" d={`M-6 ${COUNTER + 20}H700V${COUNTER + 30}H-6Z`} />
      <path className="f-oak" d={`M-6 ${COUNTER}H708V${COUNTER + 20}H-6Z`} />
      <path
        className="seam"
        d={`M10 ${COUNTER + 8}Q120 ${COUNTER + 14} 260 ${COUNTER + 7}T520 ${COUNTER + 9}T700 ${COUNTER + 7}`}
      />
    </g>
  );
}

function Splash() {
  const rows = [330, 363, 396, 429];
  const joints = rows
    .map((y, row) =>
      Array.from({ length: 13 }, (_, index) => `M${index * 60 + (row % 2) * 30} ${y}v33`).join('')
    )
    .join('');
  return (
    <g>
      <path className="f-tile thin" d={`M-6 330H700V${COUNTER}H-6Z`} />
      <path className="grout" d={`M0 363H700M0 396H700M0 429H700${joints}`} />
      <path className="shade bare" d="M-6 330H700V344H-6Z" />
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
      <path className="f-trim" d="M712 84Q712 72 724 72H812V612H712Z" />
      <path d="M712 256H806" />
      <path className="f-steel thin" d="M728 176H738V240H728ZM728 274H738V360H728Z" />
      <path className="f-lamp thin" d="M758 120H806V172H758Z" />
      <path className="thin" d="M768 134H800M768 146H800" />
      <circle className="f-rust thin" cx="782" cy="120" r="5" />
    </g>
  );
}

function Window() {
  return (
    <g>
      <path className="f-trim" d="M-10 52H96V306H-10Z" />
      <path className="f-sky thin" d="M-10 66H82V292H-10Z" />
      <path className="f-leaf bare" d="M0 291V214Q22 190 44 208Q62 188 81 200V291Z" />
      <path className="glow bare" d="M0 67H54L0 190Z" />
      <path className="thin" d="M-10 178H82" />
      <path className="f-linen" d="M-10 56H92V112Q76 124 60 112T28 112T-10 112Z" />
      <path className="seam" d="M28 62V108M60 62V108" />
      <path className="f-trim" d="M-10 302H106V318H-10Z" />
    </g>
  );
}

export default function CabinetScene({ fixed }) {
  return (
    <>
      <path className="f-butter bare" d="M0 0H800V600H0Z" />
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
