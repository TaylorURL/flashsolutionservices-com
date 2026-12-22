import { Bookcase, CurtainWindow, Picture, Plant } from './Furnishings';
import Room from './Room';

const FLOOR = 500;

function Knob({ x, y, metal = 'f-lamp', turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <circle className="shade bare" cx="3" cy="4" r="17" />
      <circle className={`${metal} thin`} r="16" />
      <circle className={metal} r="10.5" />
      <path className="glow bare" d="M-6 -3Q-3 -8 3 -7Q-2 -4 -3 1Z" />
    </g>
  );
}

function ShutDoor() {
  return (
    <g>
      <path className="f-rust" d={`M262 52H538V${FLOOR}H262Z`} />
      <path className="shade bare" d={`M262 52H538V60H270V${FLOOR}H262Z`} />
      <path
        className="thin"
        d="M306 84H392V254H306ZM412 84H498V254H412ZM306 330H392V468H306ZM412 330H498V468H412Z"
      />
      <path
        className="shade bare"
        d="M306 84H392L382 94H316V244L306 254ZM412 84H498L488 94H422V244L412 254ZM306 330H392L382 340H316V458L306 468ZM412 330H498L488 340H422V458L412 468Z"
      />
      <path
        className="seam"
        d="M316 94H382V244H316ZM422 94H488V244H422ZM316 340H382V458H316ZM422 340H488V458H422Z"
      />
      <path className="seam-light" d="M326 104V200M432 104V200M326 350V420M432 350V420" />
      <path className="f-steel thin" d="M533 104h10v44h-10ZM533 404h10v44h-10Z" />
      <path className="thin" d="M533 118h10M533 133h10M533 418h10M533 433h10" />
      <circle className="f-lamp thin" cx="284" cy="246" r="10" />
      <path className="thin" d="M284 241V250" />
      <Knob x={284} y={292} />
    </g>
  );
}

/** A point on the door swung toward the viewer: `along` runs hinge to free edge, `down` top to bottom. */
function swung(along, down) {
  const top = 52 - 30 * along;
  const bottom = FLOOR + 50 * along;
  return `${(538 - 208 * along).toFixed(0)} ${(top + down * (bottom - top)).toFixed(0)}`;
}

const swungPanel = (from, to, top, bottom) =>
  `M${swung(from, top)}L${swung(to, top)}L${swung(to, bottom)}L${swung(from, bottom)}Z`;

const PANELS = [
  [0.14, 0.46, 0.08, 0.45],
  [0.55, 0.85, 0.08, 0.45],
  [0.14, 0.46, 0.62, 0.92],
  [0.55, 0.85, 0.62, 0.92],
];

function StuckDoor() {
  return (
    <g>
      <path className="f-clay bare" d={`M262 52H400V${FLOOR}H262Z`} />
      <path className="f-oak-dark bare" d={`M262 450H400V${FLOOR}H262Z`} />
      <path className="f-trim thin" d="M260 418H400V450H260Z" />
      <path className="dusk bare" d={`M262 52H400V${FLOOR}H262Z`} />
      <path d={`M262 52V${FLOOR}M262 52H538`} />

      <path
        className="f-lumber thin"
        d="M262 150L250 158L254 176L246 190L252 214L247 236L254 252L250 270L262 282Z"
      />
      <path className="scrape" d="M258 168L254 196M259 208L255 238M259 246V270M256 184L260 200" />
      <path className="thin" d="M250 270L240 282M246 190L236 184" />

      <path className="dusk bare" d={`M538 ${FLOOR}L330 550L312 548L300 560L470 540Z`} />
      <path className="f-rust" d={swungPanel(0, 1, 0, 1)} />
      <path className="thin" d={PANELS.map((panel) => swungPanel(...panel)).join('')} />
      <path
        className="seam"
        d={PANELS.map(([from, to, top, bottom]) =>
          swungPanel(from + 0.045, to - 0.045, top + 0.018, bottom - 0.018)
        ).join('')}
      />
      <path className="f-rust" d="M330 22L312 27V545L330 550Z" />
      <path className="shade bare" d="M330 22L312 27V545L330 550Z" />
      <path
        className="f-lumber thin"
        d="M330 550L312 545V474L319 486L316 502L326 496L330 510L346 520L342 534L362 530L380 538Z"
      />
      <path
        className="f-lumber thin"
        d="M330 22L312 27V84L318 74L316 58L326 64L330 44L344 40L352 24Z"
      />
      <path className="scrape" d="M318 492V536M324 504V544M338 526L350 542M318 34V58M324 30V52" />
      <path className="f-steel thin" d="M316 272h10v44h-10Z" />
      <path className="f-ink bare" d="M319 288h4v12h-4Z" />

      <path className="f-cavity thin" d="M340 276h22v26h-22Z" />
      <path className="thin" d="M352 290L360 306" />
      <Knob x={360} y={312} metal="f-steel" turn={20} />
      <path className="f-steel thin" d="M533 104h10v44h-10ZM533 404h10v44h-10Z" />

      <path
        className="scrape"
        d="M296 566Q250 560 214 536M306 574Q240 572 196 544M318 566Q282 564 262 552M330 578Q280 586 226 568"
      />
      <path
        className="f-rust thin"
        d="M270 530L280 524L286 532ZM238 524L246 520L250 527L242 531ZM344 578L354 572L360 580Z"
      />
      <path className="f-lumber thin" d="M286 584L300 578L304 583L290 589Z" />
    </g>
  );
}

function CoatHooks() {
  return (
    <g>
      <path className="f-oak" d="M34 132H214V160H34Z" />
      <path className="seam" d="M40 142Q110 150 208 140M40 152H150" />
      <path className="shade bare" d="M58 188Q50 330 40 396H134Q150 280 126 184Z" />
      <path
        className="f-sage"
        d="M76 176Q84 166 92 176L120 194Q132 280 128 394H38Q36 280 50 194Z"
      />
      <path
        className="f-sage"
        d="M50 194Q30 250 28 350L48 354L56 250M120 194Q138 250 142 350L122 354L114 250"
      />
      <path className="thin" d="M84 180V394M62 326H78V352H62ZM92 326H108V352H92Z" />
      <path className="thin" d="M70 180L84 204L100 180" />
      <circle className="f-lamp thin" cx="91" cy="236" r="3.5" />
      <circle className="f-lamp thin" cx="91" cy="270" r="3.5" />
      <circle className="f-lamp thin" cx="91" cy="304" r="3.5" />
      <path className="f-steel thin" d="M80 146h8v22h-8ZM170 146h8v22h-8Z" />
      <path d="M160 250L172 168Q174 160 178 168L196 250" />
      <path className="f-butter" d="M150 248H206L212 330Q180 340 146 330Z" />
      <path className="seam" d="M148 268H208M147 288H209M146 308H210" />
    </g>
  );
}

function Boots() {
  return (
    <g>
      <path className="shade bare" d="M56 540H172L188 526H80Z" />
      <path className="f-lamp" d="M64 446H98V500Q124 504 124 528V536H64Z" />
      <path className="f-lamp" d="M106 450H140V504Q166 508 166 532V540H106Z" />
      <path className="f-ink thin" d="M64 530H124V538H64ZM106 534H166V542H106Z" />
      <path className="thin" d="M64 458H98M106 462H140" />
    </g>
  );
}

export default function DoorScene({ fixed, wide }) {
  return (
    <>
      <Room paint="f-plaster" horizon={FLOOR} />
      {wide && (
        <>
          <Bookcase x={-352} y={526} />
          <CurtainWindow x={-120} y={74} />
          <Bookcase x={920} y={526} />
          <Picture x={1092} y={130} />
        </>
      )}
      <CoatHooks />
      <Boots />
      <path className="f-trim" d="M640 96H740V226H640Z" />
      <path className="f-sky thin" d="M656 112H724V210H656Z" />
      <path className="f-sage thin" d="M656 180Q676 152 692 172Q708 156 724 178V210H656Z" />
      <circle className="f-lamp thin" cx="704" cy="136" r="9" />
      <Plant x={690} y={548} scale={1.45} />

      {fixed && (
        <g>
          <path className="f-sage" d="M256 528H544L572 578H228Z" />
          <path className="seam" d="M266 536H534L554 570H246Z" />
          <path className="seam" d="M250 549H549M242 562H558" />
        </g>
      )}
      <path className="f-trim" d={`M230 ${FLOOR}V20H570V${FLOOR}H538V52H262V${FLOOR}Z`} />
      <path className="thin" d={`M240 ${FLOOR}V30H560V${FLOOR}`} />
      <path className="f-trim" d="M222 6H578V22H222Z" />
      {fixed ? <ShutDoor /> : <StuckDoor />}
    </>
  );
}
