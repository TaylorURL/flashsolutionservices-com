const SIDE_MANE =
  'M64 8L40 3L44 13L16 11L27 23L3 29L20 38L0 52L20 54L6 73L26 70L20 91L38 81L42 98L56 82L64 60Z';
const SIDE_FACE =
  'M56 22Q58 12 66 15Q70 19 68 25Q77 28 80 38L94 48Q98 51 96 57L93 62Q95 66 91 68L88 69Q88 76 80 77L68 77Q62 84 56 88Q50 70 54 56Q48 40 56 22Z';

/** The lion's face from the side, in a 100 unit box, facing right. */
export default function LionProfile({ line = 0 }) {
  const ink = line ? { stroke: 'var(--ink)', strokeWidth: line } : { stroke: 'none' };
  const none = { stroke: 'none' };
  return (
    <g strokeLinejoin="round">
      <path d={SIDE_MANE} fill="var(--mane)" style={ink} />
      <path d={SIDE_FACE} fill="var(--pelt)" style={ink} />
      <path
        d="M84.5 46L92.3 49.8Q94.6 52.8 92.6 56Q86.5 54.5 84.5 46Z"
        fill="var(--ink)"
        style={none}
      />
      <path d="M66 39Q72 36 78 43Q71 46 66 39Z" fill="var(--ink)" style={none} />
      <path d="M59 22Q61 17 65 19Q66 22 63 26Z" fill="var(--ink)" style={none} />
      <path
        d="M92 62Q84 66 77 62"
        style={{ stroke: 'var(--ink)', strokeWidth: 2.6, strokeLinecap: 'round', fill: 'none' }}
      />
    </g>
  );
}
