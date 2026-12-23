const spikes = (count, outer, inner) =>
  Array.from({ length: count * 2 }, (_, i) => {
    const angle = (i / count) * Math.PI - Math.PI / 2;
    const r = i % 2 ? inner : outer;
    return `${(r * Math.cos(angle)).toFixed(1)} ${(r * Math.sin(angle)).toFixed(1)}`;
  }).join('L');
const MANE = `M${spikes(13, 49, 38.5)}Z`;

const BOTH = [-1, 1];

/**
 * The lion's face from the front, 98 units across about its own middle, with a lightning bolt for a blaze.
 * On its own it is the company's mark. `line` is the ink around it.
 */
export default function LionFace({ line = 0, bolt = true, mane = true, happy = false }) {
  const ink = line ? { stroke: 'var(--ink)', strokeWidth: line } : { stroke: 'none' };
  return (
    <g strokeLinejoin="round">
      {mane && <path d={MANE} fill="var(--mane)" style={ink} />}
      {BOTH.map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          <circle cx="23" cy="-21" r="9.5" fill="var(--pelt)" style={ink} />
          <circle cx="22.5" cy="-20.5" r="4.8" fill="var(--ink)" style={{ stroke: 'none' }} />
        </g>
      ))}
      <path
        d="M0 -30C16 -30 27 -19 26 -4C25.5 6 19 11 17 20C15 29 8 34 0 34C-8 34 -15 29 -17 20C-19 11 -25.5 6 -26 -4C-27 -19 -16 -30 0 -30Z"
        fill="var(--pelt)"
        style={ink}
      />
      <path
        d="M0 8C8 8 15 13 14 21C13 28 7 31.5 0 31.5C-7 31.5 -13 28 -14 21C-15 13 -8 8 0 8Z"
        fill="var(--muzzle)"
        style={{ stroke: 'none' }}
      />
      {bolt && (
        <path
          d="M4.5 -29.7L-8.5 -7.5H-2L-4.5 8L9 -13.5H2L8 -28.8Q6 -29.5 4.5 -29.7Z"
          fill="var(--tape)"
          style={{ stroke: 'none' }}
        />
      )}
      {BOTH.map((side) => (
        <g key={side} transform={`scale(${side} 1)`}>
          {happy ? (
            <path
              d="M10.5 -2.5Q15.5 -8.5 20.5 -2.5"
              style={{
                stroke: 'var(--ink)',
                strokeWidth: 2.6,
                strokeLinecap: 'round',
                fill: 'none',
              }}
            />
          ) : (
            <>
              <path
                d="M9.3 -3.6Q14 -11 21 -5.6Q17 2.4 9.3 -3.6Z"
                fill="var(--ink)"
                style={{ stroke: 'none' }}
              />
              <circle cx="14" cy="-5.8" r="1.3" fill="var(--muzzle)" style={{ stroke: 'none' }} />
            </>
          )}
        </g>
      ))}
      <path d="M-8 8.5H8Q9 13 0 18Q-9 13 -8 8.5Z" fill="var(--ink)" style={{ stroke: 'none' }} />
      <path
        d="M0 17V21.5Q-4 26.5 -9.5 23.5M0 21.5Q4 26.5 9.5 23.5"
        style={{ stroke: 'var(--ink)', strokeWidth: 2.4, strokeLinecap: 'round', fill: 'none' }}
      />
    </g>
  );
}
