export default function FieldError({ id, children }) {
  return (
    <p id={id} className="mt-2 font-semibold text-danger">
      {children}
    </p>
  );
}
