/** What is left out after the pictures go up: one more to hang, the paint, a level and the toolbox. */
export default function FloorTools({ className }) {
  return (
    <div className={`flex items-end justify-between ${className}`}>
      <svg
        className="house-art !h-auto !w-[13rem] lg:!w-[21rem]"
        viewBox="0 0 336 200"
        aria-hidden="true"
      >
        <path className="shade bare" d="M10 188H330L318 200H0Z" />
        <path className="f-oak" d="M22 16L150 4L166 182L38 194Z" />
        <path className="f-trim thin" d="M34 26L140 16L154 172L48 182Z" />
        <path className="f-sky thin" d="M48 40L128 32L140 160L60 168Z" />
        <circle className="f-lamp thin" cx="106" cy="62" r="11" />
        <path className="f-leaf thin" d="M56 128Q74 104 94 118Q114 96 137 116L140 160L60 168Z" />
        <path className="f-steel" d="M212 116H284L278 194H218Z" />
        <path d="M212 116Q248 66 284 116" />
        <path
          className="f-mint bare"
          d="M213 117H283L282 132Q270 130 269 148Q262 156 258 142Q254 128 240 131T213 128Z"
        />
        <path className="thin" d="M212 116H284" />
        <path className="f-oak-dark" d="M292 190L296 184L334 186V194H296Z" />
        <path className="f-steel thin" d="M276 180H296V196H276Z" />
        <path className="f-linen thin" d="M254 182H276V196H254Q258 189 254 182Z" />
      </svg>
      <svg
        className="house-art !h-auto !w-[8.5rem] lg:!w-[19rem]"
        viewBox="0 0 304 200"
        aria-hidden="true"
      >
        <path className="shade bare" d="M10 188H304L292 200H0Z" />
        <g transform="rotate(9 40 190)">
          <path className="f-rust" d="M24 0H52V192H24Z" />
          <path className="f-lamp thin" d="M30 78H46V112H30Z" />
          <path className="thin" d="M30 90H46M30 100H46M30 20H46V44H30ZM30 146H46V170H30Z" />
        </g>
        <path
          className="f-slate-dark"
          d="M150 92V66Q150 54 162 54H222Q234 54 234 66V92H220V68H164V92Z"
        />
        <path className="f-rust" d="M92 92H292V194H92Z" />
        <path className="f-rust" d="M84 82H300V118H84Z" />
        <path className="f-steel thin" d="M116 108H140V132H116ZM244 108H268V132H244Z" />
        <path className="seam" d="M102 182H282M96 92H288" />
      </svg>
    </div>
  );
}
