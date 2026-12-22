import { useId } from 'react';
import SceneFloor from '../scenes/SceneFloor';

const FENCE = 88;

const SCENE = 600;
const BASEBOARD = 58;

/** The baseboard and floor of a room scene, whose wall ends at `horizon`. */
function Boards({ horizon }) {
  const top = horizon - BASEBOARD;
  return (
    <svg className="house-art scene-art ground-boards" viewBox={`-1 ${top} 2 ${SCENE - top}`}>
      <SceneFloor x={-2600} width={5200} middle={0} horizon={horizon} />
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
 * Where a painted section ends: a baseboard over a `wood`, `tile` or `stone` floor, a `lawn`, or a fence over
 * `grass`. Beside a room scene, `horizon` is the scene's own, and `--floor-share` is how much of its height the
 * baseboard and floor take. Children are `Standing` drawings.
 */
export default function Ground({ kind = 'wood', horizon = 486, className = '', children }) {
  return (
    <div
      aria-hidden="true"
      className={`ground ground-${kind} ${className}`}
      style={{ '--floor-share': `${((SCENE - horizon + BASEBOARD) / SCENE) * 100}%` }}
    >
      {kind === 'wood' && <Boards horizon={horizon} />}
      {kind === 'grass' && <Fence />}
      {children}
    </div>
  );
}
