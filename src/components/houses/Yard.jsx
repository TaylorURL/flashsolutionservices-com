import Worker from '../figures/Worker';
import Lantern from './Lantern';

const PICKET = 'v-70l7 -9l7 9v70Z';

const GATE_PICKETS = [0.03, 0.29, 0.55, 0.81];

function ShutGate() {
  return (
    <g transform="translate(265 2)">
      <path className="f-rust" d="M0 108H77V115H0ZM0 148H77V155H0Z" />
      <path className="f-rust" d="M2 148L70 115H77L10 155H2Z" />
      <path className="f-rust" d={[3, 23, 43, 63].map((x) => `M${x} 168${PICKET}`).join('')} />
      <path className="f-steel thin" d="M-3 109H16V113H-3ZM-3 149H16V153H-3Z" />
      <path className="f-steel" d="M66 126H92V131H66Z" />
      <circle className="f-ink bare" cx="74" cy="128.5" r="2" />
    </g>
  );
}

/** The gate swung toward the viewer. `along` runs from the hinge to the free end, `down` from top to bottom. */
function openGatePoint(along, down) {
  const top = 101 + 3 * along;
  const bottom = 170 + 24 * along;
  return `${(266 + 52 * along).toFixed(1)} ${(top + down * (bottom - top)).toFixed(1)}`;
}

function openGateBar(from, to) {
  const thick = 0.1;
  return `M${openGatePoint(0, from)}L${openGatePoint(0.97, to)}L${openGatePoint(0.97, to + thick)}L${openGatePoint(0, from + thick)}Z`;
}

function OpenGate() {
  const pickets = GATE_PICKETS.map((start) => {
    const end = start + 0.18;
    const corners = [
      [start, 1],
      [start, 0],
      [start + 0.09, -0.12],
      [end, 0],
      [end, 1],
    ];
    return `M${corners.map(([along, down]) => openGatePoint(along, down)).join('L')}Z`;
  });
  return (
    <g>
      <path className="shade bare" d="M266 172L318 196H334L280 172Z" />
      <path className="f-rust" d={openGateBar(0.1, 0.1) + openGateBar(0.7, 0.7)} />
      <path className="f-rust" d={openGateBar(0.68, 0.14)} />
      <path className="f-rust" d={pickets.join('')} />
      <path className="f-steel thin" d="M262 109H275V113H262ZM262 151H275V155H262Z" />
      <path className="f-steel" d="M311 138L327 141V147L311 144Z" />
      <path className="f-steel" d="M341 124H349V138H341Z" />
    </g>
  );
}

function Mailbox() {
  return (
    <g transform="translate(462 208)">
      <path className="shade bare" d="M-6 1Q8 5 24 0L6 -4Z" />
      <path className="f-oak" d="M-4 0V-44H4V0Z" />
      <path className="f-slate" d="M-20 -44V-56Q-20 -66 -11 -66H14Q22 -66 22 -56V-44Z" />
      <path className="f-slate-dark" d="M-20 -44V-56Q-20 -66 -11 -66T-2 -56V-44Z" />
      <path className="f-rust thin" d="M8 -56V-74H18V-68H11V-56Z" />
      <path className="thin" d="M-13 -54H-9" />
    </g>
  );
}

/** The fence, the front walk and whoever is on it. `finished` is every fault in the house fixed. */
export default function Yard({ fixed, finished, climbing }) {
  return (
    <>
      <defs>
        <pattern id="pickets" width="22" height="90" patternUnits="userSpaceOnUse" x="8" y="86">
          <path className="f-trim" d="M-1 22H23V29H-1ZM-1 62H23V69H-1Z" />
          <path className="f-trim" d="M4 84V14L11 5L18 14V84Z" />
        </pattern>
      </defs>

      <path
        className="f-oak-dark"
        d="M102 168Q108 130 105 92L94 70L101 67L112 86L119 62L126 63L124 96Q124 136 130 168Z"
      />
      <path
        className="f-leaf"
        d="M58 78Q34 74 40 50Q36 28 60 24Q68 -4 98 2Q124 -14 142 8Q170 8 170 34Q190 50 172 70Q162 92 136 84Q118 98 100 86Q76 96 58 78Z"
      />
      <path
        className="leaf-line"
        d="M62 48Q70 38 80 44M92 24Q102 14 112 22M132 34Q142 28 150 36M84 68Q94 60 104 68M126 64Q138 58 146 64M112 46Q120 40 128 46"
      />

      <path
        className="f-leaf"
        d="M386 172Q376 152 392 144Q394 126 412 130Q424 116 438 128Q456 124 458 142Q474 152 464 172Z"
      />
      <path
        className="leaf-line"
        d="M400 152Q406 146 412 151M424 142Q432 136 438 142M438 158Q446 152 452 158"
      />

      <rect className="bare" fill="url(#pickets)" x="-2982" y="86" width="3240" height="88" />
      <rect className="bare" fill="url(#pickets)" x="356" y="86" width="176" height="88" />
      <rect
        className="house-far-fence bare"
        fill="url(#pickets)"
        x="532"
        y="86"
        width="968"
        height="88"
      />

      <path className="f-stone" d="M280 176H332L402 290H236Z" />
      <path className="seam" d="M274 190H341M266 206H351M256 226H363M245 250H378" />
      <path
        className="tuft"
        d="M40 186q2 -8 0 -12m4 12q1 -6 6 -9m-14 9q-1 -5 -5 -8M186 192q2 -8 0 -12m4 12q1 -6 6 -9m-14 9q-1 -5 -5 -8M432 190q2 -8 0 -12m4 12q1 -6 6 -9m-14 9q-1 -5 -5 -8"
      />

      {fixed ? <ShutGate /> : <OpenGate />}
      <path
        className="f-trim"
        d="M254 176V84H264V176ZM346 176V84H356V176ZM251 84L259 74L267 84ZM343 84L351 74L359 84Z"
      />
      <Lantern x={351} y={75} lit={finished} />
      <Mailbox />
      <g className={climbing ? 'house-walker-waits' : undefined}>
        <Worker pose={finished ? 'wave' : 'carry'} x={408} y={212} flip />
      </g>
    </>
  );
}
