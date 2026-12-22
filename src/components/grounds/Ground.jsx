import '../../styles/House.css';
import '../../styles/Pages.css';

const FENCE = 88;

function Fence() {
  return (
    <svg className="house-art ground-fence" width="100%" height={FENCE}>
      <defs>
        <pattern id="ground-pickets" width="30" height={FENCE} patternUnits="userSpaceOnUse">
          <path className="f-trim" d="M-2 26H32V35H-2ZM-2 62H32V71H-2Z" />
          <path className="f-trim" d="M6 90V17L15 5L24 17V90Z" />
        </pattern>
      </defs>
      <rect className="bare" width="100%" height={FENCE} fill="url(#ground-pickets)" />
    </svg>
  );
}

/**
 * Where a painted section ends: a baseboard over a `wood` or `tile` floor, or a fence over `grass`.
 * Children stand on it; give each the class `standing`.
 */
export default function Ground({ kind = 'wood', className = '', children }) {
  return (
    <div aria-hidden="true" className={`ground ground-${kind} ${className}`}>
      {kind === 'grass' && <Fence />}
      {children}
    </div>
  );
}
