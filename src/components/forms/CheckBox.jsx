/** A checkbox with an ink edge that turns to tape when ticked. It takes the props of an input. */
export default function CheckBox({ className = '', ...input }) {
  return <input type="checkbox" className={`check-box ${className}`} {...input} />;
}
