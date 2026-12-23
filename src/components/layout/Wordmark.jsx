import LionFace from '../figures/LionFace';
import { company } from '../../constants/companies/CompanyConstants';

const [first, ...rest] = company.name.split(' ');

/** The company name beside its mark, a lion with a strip of tape cut into a bolt down its face. Sized by the font size around it. */
export default function Wordmark({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-[0.35em] whitespace-nowrap font-display font-extrabold ${className}`}
    >
      <svg viewBox="-50 -50 100 100" aria-hidden="true" className="lion-mark h-[1.85em] w-auto">
        <LionFace />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[1em] tracking-tight">{first}</span>{' '}
        <span className="mt-[0.18em] text-[0.46em] font-bold">{rest.join(' ')}</span>
      </span>
    </span>
  );
}
