const TOP = 262;
const BASE = 508;

const picket = (x, width = 38) =>
  `M${x} ${BASE}V${TOP}L${x + width / 2} ${TOP - 24}L${x + width} ${TOP}V${BASE}Z`;

const RAILS = [308, 446];

function Fence({ from, to, pickets }) {
  return (
    <g>
      <path
        className="f-trim"
        d={RAILS.map((y) => `M${from} ${y}H${to}V${y + 24}H${from}Z`).join('')}
      />
      <path className="f-trim" d={pickets.map((x) => picket(x)).join('')} />
      <path
        className="seam"
        d={pickets
          .map((x) => `M${x + 11} ${TOP + 4}V${BASE - 8}M${x + 26} ${TOP + 30}V${BASE - 30}`)
          .join('')}
      />
      <path
        className="f-ink bare"
        d={pickets
          .flatMap((x) =>
            RAILS.map((y) => `M${x + 11} ${y + 10}h4v4h-4zM${x + 23} ${y + 10}h4v4h-4z`)
          )
          .join('')}
      />
      <path
        className="shade bare"
        d={pickets.map((x) => `M${x + 30} ${TOP}h7V${BASE}h-7Z`).join('')}
      />
    </g>
  );
}

function Post({ x }) {
  return (
    <g>
      <path className="f-trim" d={`M${x} 236H${x + 34}V528H${x}Z`} />
      <path className="shade bare" d={`M${x + 24} 238H${x + 33}V527H${x + 24}Z`} />
      <path className="seam" d={`M${x + 10} 250V516`} />
      <path className="f-trim" d={`M${x - 7} 224H${x + 41}V238H${x - 7}Z`} />
      <path className="f-trim" d={`M${x - 2} 224L${x + 17} 202L${x + 36} 224Z`} />
    </g>
  );
}

const GATE_PICKETS = [294, 338, 382, 426, 470];

function Gate() {
  return (
    <g>
      <path className="f-rust" d="M290 304H512V330H290ZM290 444H512V470H290Z" />
      <path className="f-rust" d="M292 444L484 330H512L320 444Z" />
      <path className="f-rust" d={GATE_PICKETS.map((x) => picket(x, 36)).join('')} />
      <path
        className="seam"
        d={GATE_PICKETS.map(
          (x) => `M${x + 10} ${TOP + 6}V${BASE - 10}M${x + 24} ${TOP + 40}V${BASE - 40}`
        ).join('')}
      />
      <path
        className="shade bare"
        d={GATE_PICKETS.map((x) => `M${x + 28} ${TOP}h7V${BASE}h-7Z`).join('')}
      />
      <path
        className="f-slate-dark"
        d="M262 308H352L364 317L352 326H262ZM262 448H352L364 457L352 466H262Z"
      />
      <path
        className="f-steel bare"
        d="M272 314h6v6h-6zM306 314h6v6h-6zM338 314h6v6h-6zM272 454h6v6h-6zM306 454h6v6h-6zM338 454h6v6h-6z"
      />
    </g>
  );
}

function Yard() {
  return (
    <g>
      <path className="f-sky bare" d="M0 0H800V600H0Z" />
      <path
        className="f-trim bare"
        d="M96 118Q100 88 134 92Q152 62 190 78Q226 70 232 100Q262 102 260 122H96ZM560 70Q566 48 592 52Q610 30 638 44Q666 40 668 62Q690 64 690 78H560Z"
      />
      <path className="f-linen" d="M560 200H786V420H560Z" />
      <path className="seam" d="M560 224H786M560 248H786M560 272H786M560 296H786" />
      <path className="f-slate" d="M536 204L584 116H764L812 204Z" />
      <path
        className="seam-light"
        d="M570 144H780M556 172H794M620 116L606 144M680 116V144M740 116L750 144M596 144L584 172M654 144L650 172M710 144L716 172"
      />
      <path className="f-trim thin" d="M610 224H664V290H610Z" />
      <path className="f-screen thin" d="M617 231H657V290H617Z" />
      <path className="f-oak-dark" d="M94 440Q106 340 98 230H128Q124 340 138 440Z" />
      <path
        className="f-leaf"
        d="M20 236Q-26 214 0 172Q-14 128 36 118Q56 70 110 86Q162 68 186 114Q236 126 220 172Q242 214 194 234Q166 264 126 244Q76 270 20 236Z"
      />
      <path
        className="leaf-line"
        d="M34 176Q48 160 66 170M92 128Q108 112 124 124M150 160Q166 146 184 158M76 216Q92 202 108 214M146 212Q162 200 176 210"
      />
      <path className="f-lawn" d="M-6 436Q400 420 806 436V606H-6Z" />
    </g>
  );
}

function Grass() {
  const tufts = [
    [44, 548],
    [130, 574],
    [212, 540],
    [610, 552],
    [690, 580],
    [756, 546],
    [566, 588],
    [30, 592],
  ];
  return (
    <path
      className="tuft"
      d={tufts
        .map(([x, y]) => `M${x} ${y}q3 -14 0 -22m8 22q2 -12 11 -17m-26 17q-2 -10 -9 -15`)
        .join('')}
    />
  );
}

function SoundFence() {
  return (
    <g>
      <Fence from={-10} to={250} pickets={[-6, 46, 98, 150, 202]} />
      <path className="shade bare" d="M290 508H520L540 522H300Z" />
      <Post x={248} />
      <Post x={522} />
      <Gate />
      <path className="f-slate-dark" d="M466 372H530V390H466Z" />
      <path className="f-steel" d="M480 376H556V386H480Z" />
      <path className="f-steel" d="M530 362H548V400H530Z" />
      <circle className="f-steel thin" cx="490" cy="381" r="8" />
      <path
        className="f-check thin"
        d="M232 536Q240 522 262 526Q288 520 298 534Q290 544 264 542Q242 546 232 536Z"
      />
      <g transform="translate(620 552) rotate(-8)">
        <path className="shade bare" d="M-70 10H110L96 18H-60Z" />
        <path className="f-oak" d="M-4 -7L108 -9Q116 0 108 9L-4 7Z" />
        <path className="f-slate-dark" d="M-22 -26H-2V-14H2V14H-2V28H-22L-26 14V-14Z" />
        <path className="f-slate-dark" d="M-22 -26Q-50 -34 -62 -18Q-40 -18 -24 -10Z" />
        <path className="seam" d="M12 -2H98" />
      </g>
    </g>
  );
}

function DraggingGate() {
  return (
    <g>
      <path
        className="f-oak-dark bare"
        d="M322 566L340 572L362 570L384 580L420 577L452 582L490 573L528 566L552 550L590 530L566 520L548 532L520 540L486 550L440 552L402 554L372 548L336 552Z"
      />
      <path
        className="dusk bare"
        d="M346 560L386 564L440 566L496 558L548 538L570 526L578 530L540 552L494 566L440 574L386 570Z"
      />
      <path
        className="f-check thin"
        d="M452 586L464 578L474 586L464 593ZM560 552L574 546L580 556L568 562ZM384 584L394 579L400 586L390 591Z"
      />
      <Fence from={-10} to={206} pickets={[-6, 46, 150]} />
      <path className="f-trim" d="M98 508V398L110 412L118 390L128 408L136 396V508Z" />
      <path
        className="f-trim"
        d="M206 308L236 318L228 326L240 334L206 332ZM206 446L230 452L222 460L234 470H206Z"
      />
      <g transform="translate(66 566) rotate(-82)">
        <path className="f-trim" d="M-18 0V112L-6 100L4 118L12 104L20 114V0L1 -24Z" />
        <path className="seam" d="M-7 6V96M8 20V90" />
      </g>
      <Post x={522} />
      <path className="f-steel" d="M530 336H548V374H530Z" />
      <path
        className="f-check"
        d="M214 530Q226 508 262 514Q300 508 316 530Q300 548 262 546Q226 548 214 530Z"
      />
      <g transform="rotate(7 265 528)">
        <Post x={248} />
        <Gate />
        <path className="f-slate-dark" d="M466 372H512V390H466Z" />
        <path className="f-steel" d="M480 376H534V386H480Z" />
        <circle className="f-steel thin" cx="490" cy="381" r="8" />
      </g>
      <path
        className="tuft"
        d="M470 566q3 -18 0 -28m10 28q2 -16 13 -22m-32 22q-2 -12 -11 -18M520 556q3 -18 0 -28m10 26q2 -14 13 -20m-32 22q-2 -12 -11 -18"
      />
    </g>
  );
}

export default function FenceScene({ fixed }) {
  return (
    <>
      <Yard />
      <Fence from={556} to={810} pickets={[572, 624, 676, 728, 780]} />
      <path className="f-stone" d="M300 536H506L528 556H284ZM272 572H544L560 606H252Z" />
      {fixed ? <SoundFence /> : <DraggingGate />}
      <Grass />
    </>
  );
}
