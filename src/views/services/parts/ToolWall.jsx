import { Link } from 'react-router-dom';
import Pegboard from '../../../components/boards/Pegboard';
import { services } from '../../../constants/services/ServiceConstants';

const TOOLS = {
  walls: (
    <>
      <path className="f-steel" d="M40 74L26 130Q60 138 94 130L80 74Z" />
      <path className="glow bare" d="M46 80L38 124L52 127L56 80Z" />
      <path className="f-slate" d="M42 62H78V76H42Z" />
      <path className="f-oak" d="M46 62Q50 40 45 20Q46 6 60 6T75 20Q70 40 74 62Z" />
      <circle className="f-cavity thin" cx="60" cy="17" r="4.5" />
    </>
  ),
  doors: (
    <>
      <path className="f-lamp" d="M54 52H66V132L60 138L54 132V122L42 122V112H48V106H42V94H54Z" />
      <path
        className="f-lamp"
        fillRule="evenodd"
        d="M60 6A25 25 0 1 1 59.9 6ZM60 15A9 9 0 1 0 60.1 15Z"
      />
      <path className="thin" d="M60 60V126M44 40Q50 48 60 49" />
    </>
  ),
  mounting: (
    <>
      <rect className="f-lamp" x="44" y="6" width="32" height="132" rx="3" />
      <path className="thin" d="M50 8V136M70 8V136" />
      <rect className="f-sky thin" x="52" y="52" width="16" height="38" rx="7" />
      <path className="thin" d="M52 64H68M52 78H68" />
      <circle className="f-sky thin" cx="60" cy="28" r="8" />
      <circle className="f-sky thin" cx="60" cy="114" r="8" />
      <ellipse className="f-trim thin" cx="60" cy="71" rx="4" ry="6" />
    </>
  ),
  cabinets: (
    <>
      <path className="f-steel" d="M55 66H65V126L62 138H58L55 126Z" />
      <path className="f-rust" d="M44 14Q60 2 76 14L74 54L67 68H53L46 54Z" />
      <path className="thin" d="M54 14V54M66 14V54" />
    </>
  ),
  caulk: (
    <>
      <path className="f-steel thin" d="M57 2H63V40H57Z" />
      <path className="f-rust" d="M74 34H86L104 6L93 0L72 26Z" />
      <path className="f-trim" d="M42 36H78V108H42Z" />
      <path className="f-leaf thin" d="M42 50H78V66H42Z" />
      <path className="thin" d="M50 76H70M50 84H64" />
      <path className="f-trim" d="M50 112L57 140H63L70 112Z" />
      <path className="f-rust" d="M36 30H84V40H36ZM36 104H84V114H36ZM36 38H42V106H36Z" />
    </>
  ),
  assembly: (
    <>
      <path className="f-oak" d="M52 50H68L70 138H50Z" />
      <path className="seam" d="M58 56V132" />
      <path className="f-slate-dark" d="M20 14Q16 32 20 50H100Q104 32 100 14Z" />
      <path className="thin seam-light" d="M34 18V46M86 18V46" />
    </>
  ),
  gutters: (
    <>
      <path className="f-oak" d="M34 4H44V140H34ZM76 4H86V140H76Z" />
      <path
        className="f-oak-dark thin"
        d="M44 18H76V25H44ZM44 44H76V51H44ZM44 70H76V77H44ZM44 96H76V103H44ZM44 122H76V129H44Z"
      />
    </>
  ),
  fences: (
    <>
      <path className="f-rust" d="M52 74H70L72 138H50Z" />
      <path className="f-oak" d="M54 34H68L70 76H52Z" />
      <path className="f-steel" d="M26 12H40V16H70Q92 14 104 38L98 42Q86 30 70 34H40V38H26Z" />
      <path className="thin" d="M40 16V34" />
    </>
  ),
};

/** Eight tools on a pegboard, one a service. Each leads to its service further down the page. */
export default function ToolWall({ className = '' }) {
  return (
    <nav aria-label="Services on this page" className={className}>
      <Pegboard framed>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 sm:gap-y-8">
          {services.map(({ slug, name }) => (
            <li key={slug}>
              <Link
                to={`#${slug}`}
                className="peg-tool group flex h-full flex-col items-center text-center font-semibold leading-tight text-ink"
              >
                <svg className="house-art peg-art" viewBox="0 -14 120 158" aria-hidden="true">
                  <path className="peg-hook" d="M60 -10V2" />
                  <g className="peg-swing">{TOOLS[slug]}</g>
                </svg>
                <span className="mt-3 underline decoration-transparent decoration-2 underline-offset-4 transition-colors group-hover:decoration-current">
                  {name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Pegboard>
    </nav>
  );
}
