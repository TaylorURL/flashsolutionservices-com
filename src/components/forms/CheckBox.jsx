/** A checkbox that turns blue when ticked. It takes the props of an input. */
export default function CheckBox({ className = '', ...input }) {
  return <input type="checkbox" className={`check-box ${className}`} {...input} />;
}
