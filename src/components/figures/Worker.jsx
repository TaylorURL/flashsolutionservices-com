import Figure from './Figure';

/** The ladder leans one unit right for every four up, which the climbing pose is drawn to. */
const LEAN = 0.25;
const RUNG = 18;

function Boot({ x, y, turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path className="f-oak-dark" d="M-6.5 -10H5.5Q6 -6 11 -5.5Q15 -4.5 14.5 0H-7Z" />
      <path className="thin" d="M-6.8 -2.5H14M1 -7.5L5 -8.5" />
    </g>
  );
}

function Fist({ x, y, turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path
        className="f-skin"
        d="M-4.5 -2.5Q-4.5 -5 -1.5 -5H2Q5 -5 5 -1.5V2Q5 5 1.5 5H-1.5Q-4.5 5 -4.5 2Z"
      />
      <path className="thin" d="M0.5 -1.8H4.8M0.5 1.5H4.8" />
    </g>
  );
}

/** The head from the side, about its own middle, on a neck that runs down into the collar. */
function SideHead({ x, y, turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path className="f-skin" d="M-6 4L-7 17H4L3 8Z" />
      <path
        className="f-skin"
        d="M-7 -4Q-8 5 -3 8.5Q1 11.5 5 10.5Q8 9.5 7.5 6L8 4L10.8 3Q10.5 0 8 -4Z"
      />
      <path className="f-cavity thin" d="M-8.5 -4Q-10 3 -7 7Q-4.5 6 -4 1L-2 -1V-5H-8.5Z" />
      <path className="f-skin thin" d="M-3 -1Q0.5 -2 0 1.5Q-0.5 4.5 -3 3.5Z" />
      <circle className="f-ink bare" cx="5.5" cy="0" r="1.1" />
      <path className="thin" d="M3.5 6.5Q5.5 7.5 7.3 6" />
      <path className="f-rust" d="M-9.5 -3.5Q-10.5 -14 0.5 -14Q9.5 -14 9.5 -4.5Q0 -6 -9.5 -3.5Z" />
      <path className="f-rust" d="M7 -5.5Q14 -7 19 -3Q14 -2 8.5 -3.5Z" />
      <path className="seam" d="M0 -13.5Q3 -10 3 -5.5" />
    </g>
  );
}

/** The belt over the hips, with a pouch and a hammer on the near side. */
function Belt({ x, y, turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path className="f-oak" d="M-10.5 -3H10.5V2.5H-10.5Z" />
      <path className="f-lumber thin" d="M-11 2V21Q-11 22.5 -9.5 22.5T-8 21V2Z" />
      <path className="f-steel thin" d="M-15 2.5Q-15 -2 -11 -2H-4.5V3H-12.5Z" />
      <path className="f-oak" d="M-4 0H6V11Q6 14 1 14T-4 11Z" />
      <path className="thin" d="M-4 4.5H6" />
    </g>
  );
}

function Toolbox() {
  return (
    <g>
      <path d="M-9 -20V-25Q-9 -27 -7 -27H7Q9 -27 9 -25V-20" strokeWidth="3" />
      <path className="f-rust" d="M-18 -16L-13 -21H13L18 -16V0H-18Z" />
      <path className="thin" d="M-18 -14H18" />
      <path className="f-steel thin" d="M-11 -16.5H-6V-11H-11ZM6 -16.5H11V-11H6Z" />
      <path className="shade bare" d="M-17 -5H17V-1H-17Z" />
    </g>
  );
}

function Carry() {
  return (
    <>
      <path
        className="f-sage"
        d="M-6 -78L-13 -69Q-15 -66 -16 -62L-18.5 -54.5L-11.5 -52L-9 -57.5L0 -68Z"
      />
      <Fist x={-16.5} y={-49.5} turn={100} />
      <Boot x={21} y={-0.5} turn={-14} />
      <path
        className="f-slate-dark"
        d="M-3.9 -51.1L5 -32.4Q7.1 -27.9 8.8 -23.2L15.2 -5.5L24.8 -8.5L20.1 -27.3Q18.9 -32.1 17.2 -36.8L9.9 -56.9Z"
      />
      <Boot x={-13} y={-1.5} turn={18} />
      <path
        className="f-slate"
        d="M-10.5 -53.3L-7.7 -35.8Q-6.9 -30.9 -9.5 -26.6L-18.3 -12L-9.7 -6L3.8 -23.2Q6.9 -27.1 6.8 -32.1L9.5 -54.7Z"
      />
      <SideHead x={7} y={-99} />
      <path
        className="f-sage"
        d="M0 -88.5Q7 -85.5 11.5 -88Q15.5 -80 14 -68L11 -52H-10.5Q-11 -64 -10 -73Q-8 -86 0 -88.5Z"
      />
      <Belt x={0} y={-52} />
      <g transform="translate(6 -20)">
        <Toolbox />
      </g>
      <path
        className="f-sage"
        d="M-6 -80Q-1 -88 5.5 -80L4.4 -71.7Q3.8 -66.7 5.3 -62L7.7 -54.4L0.3 -51.6L-3.8 -60.7Q-5.8 -65.3 -5.7 -70.3Z"
      />
      <Fist x={6} y={-48} turn={80} />
    </>
  );
}

function Kneel() {
  return (
    <>
      <path
        className="f-sage"
        d="M5.2 -54.9L16.4 -47.5Q20.6 -44.8 25 -47.2L36.7 -53.6L33.3 -60.4L26 -57.2Q21.4 -55.2 17.4 -58.2L10.8 -63.1Z"
      />
      <Fist x={38} y={-58.5} turn={-20} />
      <Boot x={19} y={0} />
      <path
        className="f-slate-dark"
        d="M-2 -23.5L9 -24.2Q14 -24.5 13.9 -19.5L13.8 -6.4L24.2 -5.6L27.4 -32.5Q28 -37.5 23 -37.7L-2 -38.5Z"
      />
      <Boot x={-31} y={-14} turn={86} />
      <path
        className="f-slate"
        d="M-15 -30L-9 -19.5L-25 -20.5L-24.5 -9.5L-4 -1H5Q11 -1 9.6 -6L6 -33.7Z"
      />
      <SideHead x={13} y={-77} turn={8} />
      <path
        className="f-sage"
        d="M3 -67.5Q10 -63 15.5 -65Q19 -57 14 -45L6 -29H-15.5Q-14 -48 -8 -58Q-4 -66 3 -67.5Z"
      />
      <Belt x={-4.5} y={-30} turn={4} />
      <path className="f-steel thin" d="M42 -49.8H58V-47.2H42Z" />
      <path className="f-lamp thin" d="M31 -51.5H42V-45.5H31Z" />
      <path
        className="f-sage"
        d="M-1.5 -56Q2 -65 8.6 -61.1L13.4 -53Q15.9 -48.7 20.8 -49.9L27.7 -51.8L30.3 -44.2L16.7 -39.1Q12.1 -37.3 9.1 -41.4Z"
      />
      <Fist x={33} y={-48} />
    </>
  );
}

function Wave() {
  return (
    <>
      <path
        className="f-sage"
        d="M12 -76L26.1 -82.3Q30.3 -85.1 30.9 -90L32.7 -103.3L25.3 -104.7L23 -95.8Q21.7 -90.9 17.4 -88.5L8 -86Z"
      />
      <path
        className="f-skin"
        d="M25.5 -104Q23 -110 20.5 -112.5Q22 -115.5 25 -112L25.5 -121Q27.5 -123.5 29 -121L30 -122.5Q32 -124 33 -121.5L34.5 -121Q36.5 -121.5 36.5 -118.5L36 -110Q35 -106 32.5 -103Z"
      />
      <path className="thin" d="M29 -121V-114M33 -121.5L32.5 -114" />
      {[-1, 1].map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <path className="f-oak-dark" d="M4 -11H15Q16 -6 18.5 -3.5Q19 0 17 0H4Q2.5 -5 4 -11Z" />
          <path className="thin" d="M3.5 -2.5H18.5" />
          <path
            className="f-slate"
            d="M0 -50L0.5 -44L2.1 -23.6L3.5 -5.6H15.5L14.6 -24.4L14.4 -34.4L13 -55.4H0Z"
          />
        </g>
      ))}
      <path className="f-skin" d="M-5 -93H5V-82H-5Z" />
      <path
        className="f-sage"
        d="M-17.3 -81L-25.2 -70.9Q-27.9 -66.8 -24.6 -63.1L-15.9 -53.6L-10.1 -58.4L-13.3 -63.1Q-16.1 -67.2 -13 -71.2L-10 -76Z"
      />
      <path
        className="f-sage"
        d="M-5.5 -88Q0 -82 5.5 -88Q12 -87.5 14 -82L13 -70L12.5 -52H-12.5L-13 -70L-18 -76Q-15 -87 -5.5 -88Z"
      />
      <path className="f-oak" d="M-13 -55H13V-49.5H-13Z" />
      <path className="f-steel thin" d="M-3.5 -55.5H3.5V-49H-3.5Z" />
      <path className="f-oak" d="M6 -51H16V-40Q16 -37 11 -37T6 -40Z" />
      <path className="thin" d="M6 -46.5H16" />
      <Fist x={-11} y={-53} turn={50} />
      <path
        className="f-skin thin"
        d="M-9 -100Q-12 -101 -11 -97Q-10 -94 -8 -95ZM9 -100Q12 -101 11 -97Q10 -94 8 -95Z"
      />
      <path className="f-skin" d="M-8.5 -106Q-9.5 -94 -5 -90Q0 -87 5 -90Q9.5 -94 8.5 -106Z" />
      <circle className="f-ink bare" cx="-3.5" cy="-99" r="1.1" />
      <circle className="f-ink bare" cx="3.5" cy="-99" r="1.1" />
      <path className="thin" d="M-3.5 -94.5Q0 -91.5 3.5 -94.5M0 -98.5L-0.8 -96.5H0.5" />
      <path className="f-rust" d="M-9.5 -103Q-10.5 -115 0 -115T9.5 -103Z" />
      <path className="f-rust" d="M-10 -103Q0 -108 10 -103Q0 -101.5 -10 -103Z" />
    </>
  );
}

/** Climbs a ladder whose foot stands at the origin; `climb` is how high the lower boot is above the ground. */
function Ladder({ climb }) {
  const feet = Math.round(climb / RUNG) * RUNG;
  const height = feet + 128;
  const rail = (x, y) => `M${x} ${y}L${x + height * LEAN} ${y - height}h5L${x + 5} ${y}Z`;
  const rungs = Array.from({ length: Math.floor(height / RUNG) - 1 }, (_, index) => {
    const up = (index + 1) * RUNG;
    return `M${up * LEAN + 2} ${-up}l15 -4v3.5l-15 4Z`;
  });
  return (
    <>
      <path className="f-oak-dark" d={rail(15, -4)} />
      <path className="f-lumber thin" d={rungs.join('')} />
      <g transform={`translate(${feet * LEAN} ${-feet})`}>
        <path
          className="f-sage"
          d="M4 -75L17.7 -84.4Q21.9 -87.1 22.9 -92L25.7 -106.1L18.3 -107.9L15.4 -97.7Q14.1 -92.9 9.7 -90.4L0.4 -85.3Z"
        />
        <Fist x={23} y={-111} turn={-80} />
        <Boot x={2} y={-RUNG + 1} />
        <path
          className="f-slate-dark"
          d="M-9.1 -48.5L-2.6 -43.4Q1.3 -40.3 -0.1 -35.5L-3.6 -23.9L5.6 -20.1L14.6 -39.2Q16.7 -43.7 13.2 -47.3L1.1 -59.5Z"
        />
        <Boot x={-4} y={0} />
        <path
          className="f-slate"
          d="M-17 -52L-8.2 -34.1Q-6.1 -29.6 -6.9 -24.7L-10.1 -7.3L0.1 -4.7L6.6 -25.6Q8.1 -30.4 6.6 -35.2L2 -57Z"
        />
        <SideHead x={1} y={-99} turn={-16} />
      </g>
      <path className="f-oak" d={rail(0, 0)} />
      <g transform={`translate(${feet * LEAN} ${-feet})`}>
        <path
          className="f-sage"
          d="M-5 -88.5Q1 -85 6 -87.5Q9 -80 7 -68L3 -52H-18Q-18 -64 -15.5 -73Q-13 -86 -5 -88.5Z"
        />
        <Belt x={-7.5} y={-52} />
        <path
          className="f-sage"
          d="M-8 -78Q-4 -87 3 -81L6.4 -74.7Q7.8 -70 11.8 -70.9L15.7 -71.8L18.3 -64.2L6.8 -59.8Q2.2 -58 0.2 -62.7Z"
        />
        <Fist x={20} y={-68.5} turn={-15} />
      </g>
    </>
  );
}

const POSES = { carry: Carry, kneel: Kneel, wave: Wave, ladder: Ladder };

/**
 * The worker, 113 units tall with a cap on, facing right. `pose` is ladder, carry, kneel or wave.
 * The ladder comes with its pose and stands on `x`, `y`.
 */
export default function Worker({ pose = 'carry', climb = 72, ...place }) {
  const Pose = POSES[pose];
  return (
    <Figure {...place}>
      <Pose climb={climb} />
    </Figure>
  );
}
