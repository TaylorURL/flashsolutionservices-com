import FieldError from './FieldError';

/** A labeled control, with its hint and error wired up for screen readers. */
export default function FormField({ id, label, as = 'input', hint, error, ...rest }) {
  const Control = as;
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ');
  return (
    <div>
      <label htmlFor={id} className="block font-semibold text-ink">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-1">
          {hint}
        </p>
      )}
      <Control
        id={id}
        name={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={described || undefined}
        // iOS zooms the page into any field set smaller than 16px.
        className="mt-2 block min-h-[3.25rem] w-full rounded-sm border border-ink-body bg-white px-4 py-3 text-[max(1.0625rem,16px)] text-ink transition-colors duration-150 hover:border-ink aria-[invalid=true]:border-danger"
        {...rest}
      />
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </div>
  );
}
