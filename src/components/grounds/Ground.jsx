import { useId } from 'react';

const FENCE = 88;
const BOARD = 74;
const DROP = 114;
const SPREAD = 1.45;

// The same boards as the floor of a room scene, carried on to the sides of the widest window.
const boards = Array.from({ length: 41 }, (_, index) => (index - 20) * BOARD);
const joints = [0.62, 0.24, 0.82, 0.42];
const at = (x, share) =>
  `${(x * (1 + (SPREAD - 1) * share)).toFixed(0)} ${(DROP * share).toFixed(0)}`;
const floor = boards
  .map((x, index) => {
    const share = joints[index % joints.length];
    return `M${at(x, 0)}L${at(x, 1)}M${at(x, share)}L${at(x + BOARD, share)}`;
  })
  .join('');

function Boards() {
  return (
    <svg className="house-art ground-boards" viewBox={`-1 0 2 ${DROP}`}>
      <path className="seam" vectorEffect="non-scaling-stroke" d={floor} />
    </svg>
  );
}

function Fence() {
  // A pattern inside a hidden drawing paints nothing for the others, so every fence has its own.
  const id = useId();
  return (
    <svg className="house-art ground-fence" width="100%" height={FENCE}>
      <defs>
        <pattern id={id} width="30" height={FENCE} patternUnits="userSpaceOnUse">
          <path className="f-trim" d="M-2 26H32V35H-2ZM-2 62H32V71H-2Z" />
          <path className="f-trim" d="M6 86V17L15 5L24 17V86Z" />
        </pattern>
      </defs>
      <rect className="bare" width="100%" height={FENCE} fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Where a painted section ends: a baseboard over a `wood`, `tile` or `stone` floor, or a fence over `grass`.
 * Children are `Standing` drawings.
 */
export default function Ground({ kind = 'wood', className = '', children }) {
  return (
    <div aria-hidden="true" className={`ground ground-${kind} ${className}`}>
      {kind === 'wood' && <Boards />}
      {kind === 'grass' && <Fence />}
      {children}
    </div>
  );
}
