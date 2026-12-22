import { CaulkGun, Drill, Level } from '../../../components/tools/Tools';

const TapeMeasure = () => (
  <g transform="translate(-130 -62)">
    <path className="shade bare" d="M14 20H118V126H14ZM118 100H256V122H118Z" />
    <path className="f-lamp" d="M112 90H246V110H112Z" />
    <path
      className="thin"
      d="M128 90v8M142 90v12M156 90v8M170 90v12M184 90v8M198 90v12M212 90v8M226 90v12"
    />
    <path className="f-steel" d="M246 86H252V116H246Z" />
    <path
      className="f-rust"
      d="M8 34Q8 10 32 10H88Q114 10 114 36V102Q114 114 102 114H20Q8 114 8 102Z"
    />
    <circle className="f-slate-dark" cx="60" cy="60" r="32" />
    <circle className="f-steel" cx="60" cy="60" r="20" />
  </g>
);

const Pencil = () => (
  <g transform="translate(-148 -14)">
    <path className="shade bare" d="M14 12H262L292 20L262 28H14Z" />
    <path className="f-rust" d="M4 4H24V24H4Z" />
    <path className="f-steel thin" d="M24 4H40V24H24Z" />
    <path className="f-lamp" d="M40 4H256V24H40Z" />
    <path className="thin" d="M40 11H256M40 17H256" />
    <path className="f-lumber" d="M256 4L290 14L256 24Z" />
    <path className="f-ink bare" d="M278 10.5L290 14L278 17.5Z" />
  </g>
);

const PaintChips = () =>
  ['f-butter', 'f-mint', 'f-fern', 'f-clay'].map((paint, index) => (
    <g key={paint} transform={`translate(-60 90) rotate(${index * 20 - 24})`}>
      <path className="shade bare" d="M-24 -166H36V8H-24Z" />
      <path className="f-trim" d="M-30 -172H30V2H-30Z" />
      <path className={`${paint} thin`} d="M-30 -172H30V-58H-30Z" />
      <path className="thin" d="M-18 -40H14M-18 -28H4" />
      <circle className="f-steel thin" cy="-10" r="5" />
    </g>
  ));

const Coin = () => (
  <>
    <circle className="shade bare" cx="5" cy="7" r="42" />
    <circle className="f-steel" r="42" />
    <circle className="thin" r="34" />
    <path className="f-slate thin" d="M-12 18V-4Q-16 -24 2 -24Q18 -22 14 -4L20 4L12 8V18Z" />
  </>
);

const Plate = () => (
  <>
    <circle className="shade bare" cx="8" cy="12" r="118" />
    <circle className="f-trim" r="118" />
    <circle className="f-sky thin" r="104" />
    <circle className="f-trim thin" r="94" />
    <circle className="seam" r="72" />
    <path className="seam" d="M-52 -40Q-30 -64 2 -66" />
  </>
);

const Keys = () => (
  <>
    <circle cy="-52" r="34" strokeWidth="7" />
    <g transform="translate(-14 -22) rotate(24)">
      <path
        className="f-lamp"
        fillRule="evenodd"
        d="M0 0A26 26 0 1 1 -0.1 0ZM0 10A9 9 0 1 0 0.1 10Z"
      />
      <path className="f-lamp" d="M-7 50H7V128L0 136L-7 128V116H-18V104H-7V96H-15V86H-7Z" />
    </g>
    <g transform="translate(16 -22) rotate(-28)">
      <path
        className="f-steel"
        fillRule="evenodd"
        d="M0 0A24 24 0 1 1 -0.1 0ZM0 10A8 8 0 1 0 0.1 10Z"
      />
      <path className="f-steel" d="M-7 46H7V84H16V96H7V106H14V116H7L0 126L-7 118Z" />
    </g>
  </>
);

const Knob = () => (
  <>
    <path className="shade bare" d="M-86 -40H94V56H-86Z" />
    <path className="f-steel" d="M-26 -14H26V14H-26Z" />
    <circle className="f-lamp" cx="-62" r="46" />
    <circle className="f-steel thin" cx="-62" r="24" />
    <path className="glow bare" d="M-92 -10Q-86 -34 -62 -36Q-78 -26 -80 -8Z" />
    <path className="f-steel" d="M24 -44H40V44H24Z" />
    <circle className="f-ink bare" cx="32" cy="-32" r="4" />
    <circle className="f-ink bare" cx="32" cy="32" r="4" />
    <path className="f-steel" d="M40 -8H92V8H40Z" />
  </>
);

const Hooks = () => (
  <>
    <path className="shade bare" d="M-84 -78H-44V94H-84ZM-44 -78H98V-46H-44Z" />
    <path className="f-steel" d="M-92 -88H-52V84H-92Z" />
    <path className="f-steel" d="M-52 -88H92V-56H-52Z" />
    <path className="f-steel" d="M-52 40L48 -56H74L-52 68Z" />
    <path className="f-cavity thin" d="M-78 -20h12v12h-12ZM-78 50h12v12h-12ZM20 -78h12v12h-12Z" />
    <path
      className="f-lamp thin"
      d="M40 24h16l4 6l-4 6h-16zM56 27h44l8 3l-8 3h-44zM20 62h16l4 6l-4 6h-16zM36 65h44l8 3l-8 3h-44z"
    />
  </>
);

const CabinetPull = () => (
  <>
    <path className="shade bare" d="M-116 -4H126V34H-116Z" />
    <path className="f-steel" d="M-122 -28H-86V24H-122ZM86 -28H122V24H86Z" />
    <path className="f-steel" d="M-122 -28Q0 -60 122 -28V-2Q0 -34 -122 -2Z" />
    <path className="glow bare" d="M-90 -28Q0 -46 90 -28Q0 -38 -90 -22Z" />
    <path d="M-104 44V76M104 44V76M-104 60H104M-92 52L-104 60L-92 68M92 52L104 60L92 68" />
  </>
);

const Hinge = () => (
  <>
    <path className="shade bare" d="M-72 -62H88V82H-72Z" />
    <path className="f-steel" d="M-80 -70H-10V70H-80ZM10 -70H80V70H10Z" />
    <path className="f-steel" d="M-12 -78H12V78H-12Z" />
    <path className="thin" d="M-12 -46H12M-12 -14H12M-12 18H12M-12 50H12" />
    {[-46, 0, 46].map((y) => (
      <g key={y}>
        <circle className="f-cavity thin" cx="-48" cy={y} r="8" />
        <circle className="f-cavity thin" cx="48" cy={y} r="8" />
      </g>
    ))}
  </>
);

const LooseTile = () => (
  <>
    <path className="shade bare" d="M-76 -70H92V94H-76Z" />
    <path className="f-mint" d="M-86 -82H82V82H-86Z" />
    <path className="glow bare" d="M-74 -70H-20L-70 14Z" />
    <path className="crack" d="M82 -30L44 -14L52 16L14 34L20 82" />
  </>
);

const Sponge = () => (
  <>
    <path className="shade bare" d="M-90 -44H104V66H-90Z" />
    <path
      className="f-lamp"
      d="M-98 -40Q-98 -54 -84 -54H84Q98 -54 98 -40V40Q98 54 84 54H-84Q-98 54 -98 40Z"
    />
    <path className="f-leaf" d="M-98 14Q-60 22 0 16T98 14V40Q98 54 84 54H-84Q-98 54 -98 40Z" />
    <path
      className="thin"
      d="M-70 -30h8M-40 -14h10M-10 -34h7M20 -10h9M50 -30h10M70 -8h6M-64 0h6M0 -2h6"
    />
  </>
);

const HexKey = () => (
  <>
    <path className="shade bare" d="M-78 -70H-56V64H96V86H-78Z" />
    <path className="f-steel" d="M-88 -80H-66V40Q-66 54 -52 54H88V76H-60Q-88 76 -88 48Z" />
    <path className="glow bare" d="M-84 -76H-78V48Q-78 66 -62 70Q-84 72 -84 48Z" />
  </>
);

const ScrewBag = () => (
  <>
    <path className="shade bare" d="M-68 -78H84V96H-68Z" />
    <path className="f-sky" d="M-78 -88H74L80 86H-84Z" />
    <path className="f-rust" d="M-78 -88H74V-66H-78Z" />
    <path className="glow bare" d="M-66 -58H-40L-60 70H-74Z" />
    {[
      [-40, 10, 30],
      [10, -20, -24],
      [24, 40, 64],
      [-24, 58, -8],
      [40, 0, 100],
    ].map(([x, y, turn]) => (
      <g key={x} transform={`translate(${x} ${y}) rotate(${turn})`}>
        <path className="f-lamp thin" d="M-22 -9H-14V9H-22ZM-14 -4H18L26 0L18 4H-14Z" />
      </g>
    ))}
  </>
);

const SidingOffcut = () => (
  <>
    <path className="shade bare" d="M-128 -46H146V74H-128Z" />
    <path className="f-linen" d="M-138 -58H120L136 -36L124 -8L138 18L122 62H-138Z" />
    <path className="thin" d="M-138 -44H128M-138 4H130M-138 14H136" />
    <path
      className="f-cavity thin"
      d="M-112 -54h22v5h-22ZM-60 -54h22v5h-22ZM-8 -54h22v5h-22ZM44 -54h22v5h-22Z"
    />
  </>
);

const Leaves = () => (
  <>
    <path className="f-oak" d="M-96 30Q-90 -30 -30 -36Q-34 26 -96 30Z" />
    <path className="f-leaf" d="M-10 -30Q-6 -90 56 -92Q50 -32 -10 -30Z" />
    <path className="f-rust" d="M14 60Q20 4 80 0Q74 60 14 60Z" />
    <path className="thin" d="M-108 40L-44 -24M-22 -20L42 -80M2 70L66 14" />
  </>
);

const PicketOffcut = () => (
  <>
    <path className="shade bare" d="M-126 -26H132V52H-126Z" />
    <path className="f-trim" d="M-136 -2L-104 -40H118L106 -22L124 -6L110 14L126 36H-104Z" />
    <path className="seam" d="M-96 -20H60M-60 14H96" />
    <circle className="f-ink bare" cx="-20" cy="-12" r="4" />
    <circle className="f-ink bare" cx="-20" cy="12" r="4" />
  </>
);

const Latch = () => (
  <>
    <path className="shade bare" d="M-84 -36H40V52H-84ZM48 -36H108V52H48Z" />
    <path className="f-slate" d="M-94 -46H30V42H-94Z" />
    <path className="f-slate" d="M46 -46H100V42H46Z" />
    <path className="f-steel" d="M-70 -14H92V10H-70Z" />
    <path className="f-steel" d="M-44 -34H-24V-8H-44Z" />
    <path className="f-slate-dark" d="M-14 -24H8V20H-14ZM58 -24H80V20H58Z" />
    <circle className="f-steel thin" cx="-80" cy="-32" r="6" />
    <circle className="f-steel thin" cx="-80" cy="28" r="6" />
  </>
);

const Leash = () => (
  <>
    <path
      strokeWidth="13"
      d="M-96 60Q-110 -50 -20 -56Q70 -58 58 6Q44 56 -10 36Q-40 14 -4 0Q40 -8 96 44"
    />
    <path
      className="leash"
      strokeWidth="8"
      d="M-96 60Q-110 -50 -20 -56Q70 -58 58 6Q44 56 -10 36Q-40 14 -4 0Q40 -8 96 44"
    />
    <path className="f-steel" d="M88 34L104 28L122 56Q126 72 112 74Q100 72 102 58Z" />
  </>
);

// Three things for each desk, largest first, with the job at hand in mind.
const OBJECTS = {
  walls: [Plate, PaintChips, Coin],
  doors: [Knob, Keys, TapeMeasure],
  mounting: [() => <Level x={0} y={12} />, Hooks, Pencil],
  cabinets: [CabinetPull, Hinge, TapeMeasure],
  caulk: [() => <CaulkGun x={-16} y={-20} />, LooseTile, Sponge],
  assembly: [ScrewBag, HexKey, () => <Drill x={-20} y={50} />],
  gutters: [SidingOffcut, Leaves, TapeMeasure],
  fences: [PicketOffcut, Latch, Leash],
};

/** What lies on the desk beside the paper: three things that go with the job. */
export default function DeskObjects({ slug }) {
  return OBJECTS[slug].map((Thing, index) => (
    <svg
      key={index}
      className={`house-art desk-thing desk-thing-${index + 1}`}
      viewBox="-160 -130 320 260"
      aria-hidden="true"
    >
      <Thing />
    </svg>
  ));
}
