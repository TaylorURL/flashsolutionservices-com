import { Drill, Level, PaintCan, Screwdriver } from '../../../components/tools/Tools';

const KEY_PAINTS = ['f-lamp', 'f-steel', 'f-rust', 'f-lamp', 'f-steel'];

function Key({ index }) {
  return (
    <>
      <path d="M50 4V16Q50 24 58 24" />
      <path
        className={KEY_PAINTS[index]}
        fillRule="evenodd"
        d="M50 18A22 22 0 1 1 49.9 18ZM50 26A8 8 0 1 0 50.1 26Z"
      />
      <path
        className={KEY_PAINTS[index]}
        d={
          index % 2
            ? 'M44 60H56V104L50 112L44 104V98H34V90H44V82H36V74H44Z'
            : 'M44 60H56V76H64V84H56V92H66V100H56V106L50 112L44 106Z'
        }
      />
    </>
  );
}

const ON_THE_WALL = [
  <>
    <path className="f-slate-dark" d="M8 30H92V84H8Z" />
    <path className="f-screen thin" d="M14 36H86V78H14Z" />
    <path className="sheen bare" d="M30 36H50L30 78H14V70Z" />
  </>,
  <>
    <path className="f-steel" d="M20 74H30V96ZM80 74H70V96Z" />
    <path className="f-oak" d="M4 64H96V76H4Z" />
    <path className="f-rust" d="M18 34H30V64H18Z" />
    <path className="f-sky" d="M30 40H42V64H30Z" />
    <path className="f-leaf" d="M70 48Q54 40 60 24Q72 28 70 48ZM72 48Q74 28 88 30Q88 44 72 48Z" />
    <path className="f-trim" d="M60 48H82L78 64H64Z" />
  </>,
  <>
    <path d="M50 10L28 26M50 10L72 26" />
    <path className="f-oak-dark" d="M16 24H84V100H16Z" />
    <path className="f-sky thin" d="M25 33H75V91H25Z" />
    <path className="glow bare" d="M40 34H56L34 90H26V72Z" />
  </>,
  <>
    <path className="f-linen" d="M12 28H40Q42 70 22 100H12ZM88 28H60Q58 70 78 100H88Z" />
    <path className="seam" d="M22 30V92M31 30Q32 60 22 84M78 30V92M69 30Q68 60 78 84" />
    <path className="f-oak-dark" d="M4 20H96V28H4Z" />
    <circle className="f-oak-dark" cx="5" cy="24" r="6" />
    <circle className="f-oak-dark" cx="95" cy="24" r="6" />
  </>,
  <>
    <path className="f-oak-dark" d="M24 12H76V108H24Z" />
    <path className="f-cavity thin" d="M30 18H70V42H30ZM30 48H70V72H30ZM30 78H70V102H30Z" />
    <path className="f-rust thin" d="M34 24H42V42H34Z" />
    <path className="f-lamp thin" d="M42 28H50V42H42ZM54 54H64V72H54Z" />
    <path className="f-steel" d="M60 4H82V12H70V20H60Z" />
  </>,
];

const IN_THE_BOX = [
  <>
    <path className="f-oak" d="M10 34H18V96H10ZM82 52H90V96H82Z" />
    <path className="f-linen" d="M18 62H82V80H18Z" />
    <path className="f-rust" d="M42 58H82V76H42Z" />
    <path className="f-trim" d="M20 52H40V64H20Z" />
  </>,
  <>
    <path className="f-oak" d="M16 32H84V92H16Z" />
    <path className="f-ink" d="M20 92H28V100H20ZM72 92H80V100H72Z" />
    <path
      className="thin"
      d="M22 38H78V52H22ZM22 56H78V70H22ZM22 74H78V88H22ZM46 45h8M46 63h8M46 81h8"
    />
  </>,
  <>
    <path className="f-slate" d="M34 26H66V56H34Z" />
    <path className="f-slate" d="M28 60H72V70H28Z" />
    <path className="f-steel" d="M47 70H53V90H47ZM26 90L50 84L74 90V96L50 91L26 96Z" />
    <circle className="f-ink" cx="28" cy="99" r="4" />
    <circle className="f-ink" cx="50" cy="99" r="4" />
    <circle className="f-ink" cx="72" cy="99" r="4" />
  </>,
  <>
    <path className="f-oak-dark" d="M22 18H78V102H22Z" />
    <path className="f-cavity thin" d="M28 24H72V44H28ZM28 50H72V70H28ZM28 76H72V96H28Z" />
    <path className="f-lamp thin" d="M32 28H40V44H32ZM56 56H68V70H56Z" />
    <path className="f-sky thin" d="M40 32H47V44H40ZM32 82H48V96H32Z" />
  </>,
  <>
    <path className="f-rust" d="M10 44Q50 4 90 44Z" />
    <path className="thin" d="M50 24L34 44M50 24L66 44" />
    <path className="f-steel" d="M48 24H52V72H48Z" />
    <path className="f-oak" d="M22 72H78V80H22Z" />
    <path className="f-oak" d="M30 80H36L30 102H24ZM64 80H70L76 102H70Z" />
  </>,
];

const ALONG_THE_ROOF = [
  <>
    <path className="f-steel" d="M28 20H36V44H28ZM66 20H74V44H66Z" />
    <path className="f-trim" d="M4 36H96V52Q96 66 84 66H16Q4 66 4 52Z" />
    <path className="thin" d="M4 44H96" />
  </>,
  <>
    <path className="f-trim" d="M38 8H60V74L82 90L72 104L38 82Z" />
    <path className="f-steel" d="M30 24H68V34H30ZM30 56H68V66H30Z" />
  </>,
  <>
    <path className="f-oak" d="M10 74Q14 34 52 32Q50 72 10 74Z" />
    <path className="f-leaf" d="M46 56Q48 16 90 14Q86 54 46 56Z" />
    <path className="f-rust" d="M50 98Q52 66 86 64Q82 98 50 98Z" />
    <path className="thin" d="M4 82L42 42M40 62L80 24M44 104L78 72" />
  </>,
  <>
    <path className="f-linen" d="M6 26H94L88 40L94 54L88 66H6ZM6 66H90L94 80L88 100H6Z" />
    <path className="thin" d="M6 58H90M6 92H90" />
    <circle className="f-ink bare" cx="18" cy="32" r="2.6" />
    <circle className="f-ink bare" cx="60" cy="32" r="2.6" />
  </>,
  <>
    <path className="f-oak" d="M44 8Q50 2 56 8L60 52H40Z" />
    <path className="f-steel" d="M28 52H72V68H28Z" />
    <path className="f-linen" d="M30 68H70L66 100Q50 108 34 100Z" />
    <path className="f-mint" d="M32 84H68L66 100Q50 108 34 100Z" />
  </>,
];

const Picket = () => (
  <path className="f-trim" vectorEffect="non-scaling-stroke" d="M2 100V14L50 1L98 14V100Z" />
);

const Board = () => (
  <path className="f-trim" vectorEffect="non-scaling-stroke" d="M0 2H94L99 50L94 98H0Z" />
);

const Nozzle = () => (
  <>
    <path className="f-trim" d="M43 4H57L70 74H30Z" />
    <path className="thin" d="M40 22H60M37 38H63" />
    <path className="f-steel" d="M14 74H86V96H14Z" />
  </>
);

const Marks = ({ drawings, index }) => drawings[index];

/** What stands on top of a holder. */
const Tops = {
  chest: () => (
    <svg className="house-art holder-top" viewBox="0 0 460 120" aria-hidden="true">
      <PaintCan x={110} y={118} paint="f-fern" />
      <Screwdriver x={330} y={110} turn={-4} />
    </svg>
  ),
  pegboard: () => (
    <svg className="house-art holder-top" viewBox="0 0 460 120" aria-hidden="true">
      <Level x={150} y={118} />
      <Drill x={340} y={118} />
    </svg>
  ),
  cupboards: () => (
    <svg className="house-art holder-top" viewBox="0 0 700 130" aria-hidden="true">
      <path className="f-trim" d="M60 72H190Q184 124 146 128H104Q66 124 60 72Z" />
      <circle className="f-rust" cx="98" cy="54" r="24" />
      <circle className="f-lamp" cx="146" cy="50" r="24" />
      <path className="f-trim" d="M56 70H194V80H56Z" />
      <path className="f-oak-dark" d="M560 128V40H640V128Z" />
      <path className="f-steel" d="M572 40V8H582V40ZM596 40V2H606V40Z" />
      <path className="f-oak" d="M616 40L620 6Q628 -2 634 6L630 40Z" />
      <path className="f-mint thin" d="M560 72H640V96H560Z" />
      <g transform="translate(330 128)">
        <path className="f-steel" d="M0 0H70V-8H0Z" />
        <path className="f-lamp thin" d="M8 -8H28V-20H22V-60H14V-20H8Z" />
        <path className="f-rust" d="M6 -96H20L22 -60H8Z" />
      </g>
    </svg>
  ),
  carton: () => (
    <svg className="house-art holder-flaps" viewBox="0 0 700 90" aria-hidden="true">
      <path className="f-card-dark" d="M60 90L96 34H604L640 90Z" />
      <path className="f-oak" d="M210 86L236 2H262L240 88ZM420 88L400 10H426L450 86Z" />
      <path className="f-linen" d="M290 88V18H384V88Z" />
      <path className="thin" d="M306 34H368M306 46H350M306 58H368" />
      <path className="f-card" d="M2 90L-24 34H60L96 90ZM698 90L724 34H640L604 90Z" />
    </svg>
  ),
  gutter: () => (
    <div aria-hidden="true" className="holder-gutter-pipe">
      <svg className="house-art holder-leaves" viewBox="0 0 260 50">
        <path
          className="f-leaf"
          d="M8 50Q4 16 40 8Q46 36 34 50ZM150 50Q152 18 190 14Q190 40 176 50Z"
        />
        <path
          className="f-oak"
          d="M44 50Q50 20 86 24Q82 44 72 50ZM196 50Q198 28 236 30Q230 48 220 50Z"
        />
        <path className="f-rust" d="M94 50Q92 26 126 14Q138 36 124 50Z" />
      </svg>
    </div>
  ),
};

const Mark = {
  keys: Key,
  pegboard: ({ index }) => <Marks drawings={ON_THE_WALL} index={index} />,
  carton: ({ index }) => <Marks drawings={IN_THE_BOX} index={index} />,
  gutter: ({ index }) => <Marks drawings={ALONG_THE_ROOF} index={index} />,
  tubes: Nozzle,
};

/** A job written on a fence board: upright on wide windows, lying on its side on a phone. */
const Boards = () => (
  <>
    <svg
      className="house-art holder-board max-lg:hidden"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <Picket />
    </svg>
    <svg
      className="house-art holder-board lg:hidden"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <Board />
    </svg>
  </>
);

/**
 * Every job in a service, on something from that kind of work. `as` is the drawers of a tool `chest`, a board of
 * `keys`, a `pegboard`, a run of kitchen `cupboards`, caulk `tubes` on a ledge, the side of a `carton`, tags on a
 * `gutter` or the `pickets` of a fence.
 */
export default function JobHolder({ as, jobs }) {
  const Top = Tops[as];
  const Drawing = Mark[as];
  return (
    <div className={`holder holder-${as}`}>
      {Top && <Top />}
      <ul className={`holder-list ${as === 'pegboard' ? 'pegboard pegboard-framed' : ''}`}>
        {jobs.map((job, index) => (
          <li key={job} className="holder-item">
            {Drawing && (
              <svg className="house-art holder-mark" viewBox="0 0 100 116" aria-hidden="true">
                <Drawing index={index} />
              </svg>
            )}
            {as === 'pickets' && <Boards />}
            <span className="holder-label">{job}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
