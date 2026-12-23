// One half of the face, drawn from the middle line to the right. The other half is its mirror.
const TIPS = [
  [0, -40],
  [13, -50],
  [21, -41],
  [35, -41],
  [36, -28],
  [48, -18],
  [43, -5],
  [49, 10],
  [39, 18],
  [38, 33],
  [26, 35],
  [18, 47],
  [8, 42],
  [0, 50],
];
const RUFF = [
  [0, -33],
  [16, -34],
  [27, -24],
  [32, -8],
  [30, 8],
  [24, 22],
  [14, 34],
  [0, 38],
];
const EDGE = [
  [0, -27],
  [12, -25],
  [20, -15],
  [21, -1],
  [15, 12],
  [12, 23],
  [6, 30],
  [0, 31],
];

const FACE = [
  ['light', 'M0 -27L12 -25L7 -13L0 -9Z'],
  ['mid', 'M12 -25L20 -15L19 -9L7 -13Z'],
  ['deep', 'M20 -15L21 -1L15 12L9 2L19 -9Z'],
  ['mid', 'M7 -13L19 -9L9 2L5.5 -4Z'],
  ['pale', 'M0 -9L7 -13L5.5 -4L7 9L0 9Z'],
  ['mid', 'M5.5 -4L9 2L15 12L7 9Z'],
  ['pale', 'M0 9L7 9L15 12L12 23L4 17L0 19Z'],
  ['light', 'M4 17L12 23L6 30L0 31V19Z'],
];
const MARKS = [
  'M5.8 -5.2L9 -8.4L17.6 -10.2L14.6 -5L9.5 -3.4Z',
  'M-0.1 9H7.6L6 13.2L-0.1 17.5Z',
  'M-0.1 17H0.9V20.2L8.4 21.6L8 22.9L-0.1 21.6Z',
];

/** The triangles that fill the ring between two lines of points. */
function facets(outer, inner) {
  const found = [];
  let i = 0;
  let j = 0;
  while (i < outer.length - 1 || j < inner.length - 1) {
    const next = (i + 1) / (outer.length - 1) <= (j + 1) / (inner.length - 1);
    if (j === inner.length - 1 || next) {
      found.push([outer[i], outer[i + 1], inner[j]]);
      i += 1;
    } else {
      found.push([outer[i], inner[j], inner[j + 1]]);
      j += 1;
    }
  }
  return found.map((points) => `M${points.map((point) => point.join(' ')).join('L')}Z`);
}

const MANE = [
  ['mane', facets(TIPS, RUFF)],
  ['ruff', facets(RUFF, EDGE)],
];
const TONES = 4;
const SIDES = [1, -1];

/** The company's mark: a lion's face cut in facets, 98 units across about its own middle, with a bolt on its brow. */
export default function LionFace() {
  return (
    <g strokeLinejoin="round">
      {SIDES.map((side, half) => (
        <g key={side} transform={`scale(${side} 1)`}>
          {MANE.map(([ring, paths]) =>
            paths.map((d, index) => (
              <path
                key={d}
                d={d}
                fill={`var(--${ring}-${(index + half) % TONES})`}
                stroke="var(--mark)"
                strokeWidth="0.5"
              />
            ))
          )}
          <path d="M15 -29L24 -34L27 -24L20 -17Z" fill="var(--pelt-mid)" />
          <path d="M18 -27L23.5 -30.5L24.5 -24L20.5 -20Z" fill="var(--mark)" />
          {FACE.map(([tone, d]) => (
            <path
              key={d}
              d={d}
              fill={`var(--pelt-${tone})`}
              stroke={`var(--pelt-${tone})`}
              strokeWidth="0.25"
            />
          ))}
        </g>
      ))}
      {SIDES.map((side) =>
        MARKS.map((d) => (
          <path key={`${side}${d}`} d={d} fill="var(--mark)" transform={`scale(${side} 1)`} />
        ))
      )}
      <path d="M3.4 -27L-4.6 -13.5H-0.6L-2.6 -2.5L5 -17H1.1L6.6 -26.4Z" fill="var(--bolt)" />
    </g>
  );
}
