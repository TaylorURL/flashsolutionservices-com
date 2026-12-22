import Figure from './Figure';

function Sleep() {
  return (
    <>
      <path
        className="f-ink"
        d="M-20 0Q-23 -12 -12 -14Q0 -18 8 -11Q16 -15 14 -20L19 -17L23 -20Q26 -12 20 -7Q18 0 12 0Z"
      />
      <path className="sheen-line" d="M-12 -8Q-5 -11 0 -6" />
      <path className="sheen-line" d="M14.5 -11Q16 -9.6 17.5 -11" />
    </>
  );
}

function Loaf() {
  return (
    <>
      <path
        className="f-ink"
        d="M-22 0Q-26 -9 -20 -15Q-12 -22 1 -20Q2 -23 3 -25L3.5 -33L9 -28.5Q12 -29.3 15 -28.5L20 -33L21 -25Q24 -19 20 -14Q21 -4 17 0Z"
      />
      <path className="sheen-line" d="M-15 -4Q-16 -11 -8 -13M3 -2Q8 -5 13 -2" />
      <path
        className="sheen-line"
        d="M6.5 -21.5Q8.2 -19.8 10 -21.5M14.5 -21.5Q16.2 -19.8 18 -21.5"
      />
    </>
  );
}

function Sit() {
  return (
    <>
      <path strokeWidth="5.5" d="M-10 -3Q-24 1 -27 -6Q-29 -12 -24 -15" />
      <path
        className="f-ink"
        d="M-11 0Q-19 -3 -17 -14Q-14 -25 -4 -31Q-3 -34 -3 -37L-3.5 -46L2.5 -41.5Q6 -42.5 9.5 -41.5L15 -46L15.5 -37Q17 -31 11 -27.5Q12 -20 10.5 -12L11 -3Q15 -3 15 0Z"
      />
      <path className="sheen-line" d="M-10 -5Q-13 -13 -5 -16Q0 -17 1 -11M4.5 -14L4.5 -4" />
      <path
        className="f-lamp bare"
        d="M0 -35Q2 -38 4.5 -35Q2 -33 0 -35ZM8 -35Q10.5 -38 12.5 -35Q10.5 -33 8 -35Z"
      />
      <path className="thin" d="M2.3 -36.5V-34M10.3 -36.5V-34" />
      <path className="f-clay bare" d="M5 -32.5H7.6L6.3 -31Z" />
    </>
  );
}

function Walk() {
  return (
    <>
      <path strokeWidth="4.5" d="M-19 -19Q-28 -22 -28 -32Q-28 -40 -34 -41" />
      <path
        className="f-ink"
        d="M-10 -12L-6 -5L-9 0H-4L-1 -6L-3 -12ZM11 -12L8 -6L4 0H9L13 -5L18 -12Z"
      />
      <path
        className="f-ink"
        d="M-21 -21Q-12 -25 0 -23Q9 -23 15 -28L16 -37L21 -32.5Q25 -33 27 -32L32 -35.5L32.5 -28Q35 -25 34 -23Q32 -19 26 -19Q23 -14 20 -12L21 -2H24V0H16L14 -11Q2 -8 -8 -11L-14 -7L-15 -2H-12V0H-20L-20 -8Q-25 -14 -21 -21Z"
      />
      <path className="sheen-line" d="M-14 -10Q-16 -16 -10 -18" />
      <path className="f-lamp bare" d="M25.5 -27.5Q28 -30 30 -27.5Q28 -25.5 25.5 -27.5Z" />
      <path className="thin" d="M28 -29V-26.5" />
    </>
  );
}

const POSES = { sleep: Sleep, sit: Sit, walk: Walk, loaf: Loaf };

/** The black cat, about 45 units long, facing right. `pose` is sleep, sit, walk or loaf. */
export default function Cat({ pose = 'sit', ...place }) {
  const Pose = POSES[pose];
  return (
    <Figure {...place}>
      <Pose />
    </Figure>
  );
}
