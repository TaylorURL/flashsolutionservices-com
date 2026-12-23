import Figure from './Figure';
import LionFace from './LionFace';

const pelt = { fill: 'var(--pelt)' };
const tuft = { fill: 'var(--mane)' };

function Head({ x, y, scale = 0.32, ...rest }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <LionFace line={4} bolt={false} {...rest} />
    </g>
  );
}

function Sleep() {
  return (
    <>
      <path strokeWidth="5" d="M-22 -4Q-32 -2 -30 -10" />
      <path strokeWidth="2.4" style={{ stroke: 'var(--pelt)' }} d="M-22 -4Q-32 -2 -30 -10" />
      <path style={tuft} d="M-33 -9L-31 -16L-26 -10Z" />
      <path style={pelt} d="M-24 0Q-27 -14 -14 -17Q0 -20 12 -14L22 0Z" />
      <path className="thin" d="M-16 -2Q-17 -10 -9 -11" />
      <Head x={14} y={-16} happy />
      <path style={pelt} d="M8 0Q8 -4 12 -4H26Q30 -4 30 0Z" />
    </>
  );
}

function Sit() {
  return (
    <>
      <path strokeWidth="5" d="M-10 -3Q-24 1 -27 -8" />
      <path strokeWidth="2.4" style={{ stroke: 'var(--pelt)' }} d="M-10 -3Q-24 1 -27 -8" />
      <path style={tuft} d="M-31 -7L-28 -15L-23 -9Z" />
      <path
        style={pelt}
        d="M-11 0Q-19 -3 -17 -14Q-14 -25 -4 -31H11Q12 -20 10.5 -12L11 -3Q15 -3 15 0Z"
      />
      <path className="thin" d="M-10 -5Q-13 -13 -5 -16Q0 -17 1 -11M4.5 -14V-4" />
      <Head x={5} y={-34} />
    </>
  );
}

function Walk() {
  return (
    <>
      <path strokeWidth="5" d="M-19 -19Q-30 -20 -31 -32" />
      <path strokeWidth="2.4" style={{ stroke: 'var(--pelt)' }} d="M-19 -19Q-30 -20 -31 -32" />
      <path style={tuft} d="M-35 -31L-32 -40L-27 -32Z" />
      <path
        style={{ fill: 'var(--pelt-dark)' }}
        d="M-10 -12L-6 -5L-9 0H-3L0 -6L-2 -12ZM11 -12L8 -6L4 0H10L14 -5L18 -12Z"
      />
      <path
        style={pelt}
        d="M-21 -21Q-12 -25 0 -23H22L20 -12L21 -2H24V0H16L14 -11Q2 -8 -8 -11L-14 -7L-15 -2H-12V0H-20L-20 -8Q-25 -14 -21 -21Z"
      />
      <Head x={22} y={-27} />
    </>
  );
}

function Loaf() {
  return (
    <>
      <path strokeWidth="5" d="M-24 -4Q-36 -2 -36 8" />
      <path strokeWidth="2.4" style={{ stroke: 'var(--pelt)' }} d="M-24 -4Q-36 -2 -36 8" />
      <path style={tuft} d="M-40 7L-35 17L-32 7Z" />
      <path style={pelt} d="M-26 0Q-29 -14 -18 -18Q-2 -22 14 -16L20 0Z" />
      <path className="thin" d="M-16 -1Q-20 -10 -10 -12" />
      <Head x={12} y={-20} />
      <path style={pelt} d="M2 0Q2 -5 6 -5H20Q24 -5 24 0Z" />
    </>
  );
}

const POSES = { sleep: Sleep, sit: Sit, walk: Walk, loaf: Loaf };

/** The lion, about 50 units long, facing right. `pose` is sleep, sit, walk or loaf. */
export default function Lion({ pose = 'sit', ...place }) {
  const Pose = POSES[pose];
  return (
    <Figure {...place}>
      <Pose />
    </Figure>
  );
}
