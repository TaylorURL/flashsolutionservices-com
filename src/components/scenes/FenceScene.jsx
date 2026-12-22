import { Cloud, Fence, Pickets, Tree } from './Yard';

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

const run = (from, count) => Array.from({ length: count }, (_, index) => from + index * 52);
const NEAR_RIGHT = run(572, 5);
const FAR_RIGHT = run(572, 20);
const NEAR_LEFT = [-6];
const FAR_LEFT = run(-786, 16);

const GATE_PICKETS = [294, 338, 382, 426, 470];

function Gate() {
  return (
    <g>
      <path className="f-rust" d="M290 304H512V330H290ZM290 444H512V470H290Z" />
      <path className="f-rust" d="M292 444L484 330H512L320 444Z" />
      <Pickets at={GATE_PICKETS} width={36} paint="f-rust" />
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

/** The house behind the fence, 276 units wide from its left eave. */
function Neighbors({ x }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path className="f-linen" d="M24 200H250V430H24Z" />
      <path className="seam" d="M24 224H250M24 248H250M24 272H250M24 296H250" />
      <path className="f-slate" d="M0 204L48 116H228L276 204Z" />
      <path
        className="seam-light"
        d="M34 144H244M20 172H258M84 116L70 144M144 116V144M204 116L214 144M60 144L48 172M118 144L114 172M174 144L180 172"
      />
      <path className="f-trim thin" d="M74 224H128V290H74Z" />
      <path className="f-screen thin" d="M81 231H121V290H81Z" />
    </g>
  );
}

function Lawn() {
  return (
    <g>
      <path className="f-sky bare" d="M-800 0H1600V600H-800Z" />
      <Cloud x={96} y={122} />
      <Cloud x={556} y={78} />
      <Cloud x={-420} y={86} />
      <Cloud x={1120} y={110} />
      <Neighbors x={536} />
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
    [-90, 556],
    [-210, 580],
    [-420, 548],
    [870, 584],
    [990, 552],
    [1240, 574],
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

function SoundFence({ start }) {
  return (
    <g>
      <Fence from={start[0] - 24} to={250} pickets={[...start, 46, 98, 150, 202]} />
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

function DraggingGate({ start }) {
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
      <Fence from={start[0] - 24} to={206} pickets={[...start, 46, 150]} />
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

export default function FenceScene({ fixed, wide }) {
  const start = wide ? FAR_LEFT : NEAR_LEFT;
  return (
    <>
      <Lawn />
      {wide && (
        <>
          <Neighbors x={-300} />
          <Neighbors x={1130} />
          <Tree x={-440} y={440} />
          <Tree x={960} y={440} />
        </>
      )}
      <Tree x={114} y={440} />
      <path className="f-lawn" d="M-806 442Q400 418 1606 442V606H-806Z" />
      <Fence from={556} to={wide ? 1610 : 810} pickets={wide ? FAR_RIGHT : NEAR_RIGHT} />
      <path className="f-stone" d="M300 536H506L528 556H284ZM272 572H544L560 606H252Z" />
      {fixed ? <SoundFence start={start} /> : <DraggingGate start={start} />}
      <Grass />
    </>
  );
}
