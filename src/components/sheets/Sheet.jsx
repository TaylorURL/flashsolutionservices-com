/** A white panel for a list that goes with the visitor. */
export default function Sheet({ className = '', children }) {
  return <div className={`sheet ${className}`}>{children}</div>;
}
