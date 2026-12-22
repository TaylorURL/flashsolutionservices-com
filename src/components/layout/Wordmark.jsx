import { company } from '../../constants/companies/CompanyConstants';

const [first, ...rest] = company.name.split(' ');

/** The company name beside its mark, a strip of tape cut into a lightning bolt. Sized by the font size around it. */
export default function Wordmark({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-[0.35em] whitespace-nowrap font-display font-extrabold ${className}`}
    >
      <svg viewBox="0 0 32 40" aria-hidden="true" className="h-[1.6em] w-auto text-tape">
        <path
          fill="currentColor"
          d="M12.6 1.6 15 3l2.4-1.8L19.8 3l2.5-1.7L24.6 3l2.5-1.5L20.6 15H29L15.2 35.2l-1-.4-.6 2.3-1.5-.8-1.7 2.2L14.2 22H4.6z"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[1em] tracking-tight">{first}</span>{' '}
        <span className="mt-[0.18em] text-[0.46em] font-bold">{rest.join(' ')}</span>
      </span>
    </span>
  );
}
