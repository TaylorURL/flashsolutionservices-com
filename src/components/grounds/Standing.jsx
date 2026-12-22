/** A drawing that stands on a `Ground`. `box` is its viewBox, and `className` sets its height and place. */
export default function Standing({ box, className = '', children }) {
  return (
    <svg className={`house-art standing ${className}`} viewBox={box}>
      {children}
    </svg>
  );
}
