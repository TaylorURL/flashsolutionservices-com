import { Plus } from 'lucide-react';
import Cat from '../../../components/figures/Cat';
import { iconSize } from '../../../constants/icons/IconSizeConstants';

/** A window with the curtains tied back, and the cat on its sill. */
function CatWindow({ pose }) {
  return (
    <svg className="house-art" viewBox="0 0 400 350" aria-hidden="true">
      <path className="shade bare" d="M58 44H362V322H58Z" />
      <rect className="f-trim" x="46" y="30" width="308" height="272" />
      <rect className="f-sky" x="62" y="46" width="276" height="240" />
      <path
        className="f-trim bare"
        d="M214 92Q216 78 232 80Q240 66 256 74Q274 70 276 86Q290 88 288 100H212Q204 96 214 92Z"
      />
      <path
        className="f-leaf"
        d="M62 286V212Q84 186 112 200Q134 172 166 192Q196 178 214 206Q244 192 262 212Q300 194 338 220V286Z"
      />
      <path
        className="leaf-line"
        d="M92 224Q104 214 116 224M150 214Q164 204 176 216M280 230Q292 220 306 230"
      />
      <path className="f-trim" d="M194 46H206V286H194ZM62 150H338V160H62Z" />
      <path className="glow bare" d="M78 46H122L62 140V72Z" />
      <path className="f-butter" d="M40 28H152Q146 120 74 176Q92 234 84 300H34Z" />
      <path className="f-butter" d="M360 28H248Q254 120 326 176Q308 234 316 300H366Z" />
      <path
        className="seam"
        d="M66 28Q72 112 56 172M100 28Q100 108 66 172M334 28Q328 112 344 172M300 28Q300 108 334 172"
      />
      <path className="f-rust" d="M36 168L80 172V186L36 184ZM364 168L320 172V186L364 184Z" />
      <path className="f-oak-dark" d="M20 18H380V28H20Z" />
      <circle className="f-oak-dark" cx="18" cy="23" r="9" />
      <circle className="f-oak-dark" cx="382" cy="23" r="9" />
      <path className="f-trim" d="M26 298H374V316H26Z" />
      <path className="f-trim" d="M42 316H358V330H42Z" />
      <Cat pose={pose} x={196} y={298} scale={2.3} />
    </svg>
  );
}

export default function QuestionsSection({ service, layout }) {
  return (
    <section aria-labelledby="questions" className={`paint-${service.paint} text-ink`}>
      <div className="page section grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div>
          <h2 id="questions" className="text-[clamp(2.5rem,5.4vw,5rem)] leading-[0.95]">
            Good to know
          </h2>
          <div className="mt-8 max-w-[17rem] sm:max-w-[24rem] lg:mt-12 lg:max-w-[30rem]">
            <CatWindow pose={layout.cat} />
          </div>
        </div>
        <div className="question-sheet">
          {service.questions.map(({ q, a }, index) => (
            <details key={q} open={index === 0} className="question">
              <summary>
                <h3 className="text-[1.375rem] leading-tight sm:text-[1.625rem]">{q}</h3>
                <Plus size={iconSize.large} strokeWidth={2.5} aria-hidden="true" />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
