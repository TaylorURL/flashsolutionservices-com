/** A clipboard with a sheet of paper on it. `on` is what sits on the board outside the paper. */
export default function Clipboard({ on, className = '', children }) {
  return (
    <div className={`clipboard ${className}`}>
      {on}
      <svg className="house-art clipboard-clip" viewBox="0 0 176 76" aria-hidden="true">
        <path className="f-steel" d="M64 32Q64 4 88 4T112 32Z" />
        <circle className="f-ink" cx="88" cy="20" r="7" />
        <path className="f-steel" d="M20 32H156Q164 32 166 42L172 70H4L10 42Q12 32 20 32Z" />
        <path className="sheen-line" d="M22 44H154" />
      </svg>
      <div className="clipboard-paper">{children}</div>
    </div>
  );
}
