/** A pegboard. `framed` hangs it on a wall with an edge around it; without, it fills its section as the wall. */
export default function Pegboard({ framed = false, className = '', children }) {
  return (
    <div className={`pegboard ${framed ? 'pegboard-framed' : ''} ${className}`}>{children}</div>
  );
}
