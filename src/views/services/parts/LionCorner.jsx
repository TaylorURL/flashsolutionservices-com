import Lion from '../../../components/figures/Lion';
import { Plant, PlainDoor } from '../../../components/scenes/Furnishings';

function Window() {
  return (
    <>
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
      <Lion pose="loaf" x={196} y={298} scale={2.3} />
    </>
  );
}

function Doormat() {
  return (
    <>
      <PlainDoor x={150} top={24} floor={330} paint="f-rust" />
      <path className="f-oak-dark" d="M44 352H292L316 378H20Z" />
      <path className="seam" d="M54 360H298M40 369H308" />
      <Lion pose="sit" x={236} y={368} scale={2.1} />
      <Plant x={350} y={374} scale={0.95} />
    </>
  );
}

function Shelf() {
  return (
    <>
      <path className="shade bare" d="M20 190H392V204H20Z" />
      <path className="f-steel" d="M64 184H78V236ZM322 184H336V236Z" />
      <path className="f-oak" d="M8 172H392V188H8Z" />
      <Plant x={56} y={172} scale={0.8} />
      <path className="f-rust" d="M296 82H318V172H296Z" />
      <path className="f-sky" d="M318 94H336V172H318Z" />
      <path className="f-trim" d="M338 172L356 90L376 96L358 172Z" />
      <Lion pose="sleep" x={196} y={172} scale={3} />
      <path className="f-oak-dark" d="M54 372L72 280H88L82 372ZM320 372L304 280H288L294 372Z" />
      <path className="f-oak-dark" d="M70 324H306V336H70Z" />
      <path className="f-butter" d="M52 262H324V286H52Z" />
      <path className="seam" d="M60 274H316" />
    </>
  );
}

function Counter() {
  return (
    <>
      <path className="f-ink" d="M28 350H372V376H28Z" />
      <path className="f-sage" d="M14 178H386V352H14Z" />
      <path
        className="thin"
        d="M30 194H126V336H30ZM146 194H254V226H146ZM146 238H254V280H146ZM146 292H254V336H146ZM274 194H370V336H274Z"
      />
      <path
        className="f-steel"
        d="M112 250H120V284H112ZM280 250H288V284H280ZM182 206H218V213H182ZM182 254H218V261H182ZM182 310H218V317H182Z"
      />
      <path className="f-oak" d="M2 158H398V180H2Z" />
      <path className="f-steel" d="M292 158Q286 108 322 104Q358 108 352 158Z" />
      <path d="M300 112Q302 70 322 70T344 112" />
      <path className="f-steel" d="M350 132L382 112L386 122L354 148Z" />
      <circle className="f-ink" cx="322" cy="100" r="5" />
      <Lion pose="loaf" x={140} y={158} scale={3} />
    </>
  );
}

function BathMat() {
  return (
    <>
      <path
        className="f-steel"
        d="M352 96V34Q352 12 330 12T308 34V46H320V36Q320 24 330 24T340 36V96Z"
      />
      <path className="f-steel" d="M52 306H78L70 352H48ZM322 306H348L352 352H330Z" />
      <path className="f-trim" d="M16 118H384Q382 260 340 316H60Q18 260 16 118Z" />
      <path className="shade bare" d="M20 170Q200 200 380 170Q372 270 338 314H62Q28 270 20 170Z" />
      <path className="f-trim" d="M4 98H396Q400 122 392 122H8Q0 122 4 98Z" />
      <path className="f-butter" d="M54 104H130V216Q92 226 54 216Z" />
      <path className="seam" d="M60 200Q92 208 124 200M60 188Q92 196 124 188" />
      <path className="f-rust" d="M86 352H352L388 378H50Z" />
      <path className="seam" d="M80 360H364M66 369H376" />
      <Lion pose="sit" x={232} y={368} scale={2.5} />
    </>
  );
}

function LionInBox() {
  return (
    <>
      <path className="f-card-dark" d="M84 172L112 132H292L320 172Z" />
      <Lion pose="sit" x={196} y={214} scale={3.4} />
      <path className="f-card" d="M84 172L20 130L-2 164L70 206ZM320 172L384 130L402 164L334 206Z" />
      <path className="shade bare" d="M84 366H350L376 350H100Z" />
      <path className="f-card" d="M76 172H328V366H76Z" />
      <path className="f-card-tape thin" d="M190 172H214V214H190Z" />
      <path
        className="thin"
        d="M104 348V312M94 324L104 310L114 324M136 348V312M126 324L136 310L146 324M232 326H300M232 340H282"
      />
      <path className="f-linen" d="M236 246L304 238L310 288L242 296Z" />
      <path className="thin" d="M248 258L292 253M249 268L280 264M251 280L296 275" />
    </>
  );
}

const picket = (x, top) => `M${x} 384V${top + 26}L${x + 23} ${top}L${x + 46} ${top + 26}V384Z`;

function FenceTop() {
  return (
    <>
      <path className="f-leaf" d="M250 384V190Q262 138 312 150Q352 116 392 160V384Z" />
      <path
        className="leaf-line"
        d="M286 196Q304 180 322 196M340 176Q356 164 372 178M332 236Q348 222 364 238"
      />
      <path className="f-trim" d="M0 210H400V232H0ZM0 316H400V338H0Z" />
      <path
        className="f-trim"
        d={[4, 62, 120, 178, 236, 294, 352].map((x) => picket(x, 150)).join('')}
      />
      <Lion pose="walk" x={176} y={158} scale={2.9} />
    </>
  );
}

function GatePost() {
  return (
    <>
      <path className="f-oak-dark" d="M296 384Q306 250 282 170H342Q324 260 336 384Z" />
      <path
        className="f-leaf"
        d="M200 186Q150 170 178 120Q168 60 232 58Q262 8 322 34Q384 26 390 88Q424 130 384 166Q352 208 306 186Q250 212 200 186Z"
      />
      <path
        className="leaf-line"
        d="M222 112Q240 92 260 110M292 78Q314 60 334 80M320 138Q340 122 358 140"
      />
      <path className="f-trim" d="M0 236H104V256H0ZM0 326H104V346H0Z" />
      <path className="f-trim" d={[-14, 40].map((x) => picket(x, 188)).join('')} />
      <path className="f-trim" d="M100 190H146V384H100Z" />
      <path className="shade bare" d="M130 192H145V383H130Z" />
      <path className="f-trim" d="M90 174H156V190H90Z" />
      <path className="f-slate" d="M146 254H172V262H146ZM168 246H176V270H168Z" />
      <Lion pose="sit" x={124} y={174} scale={2.4} />
    </>
  );
}

const CORNERS = {
  walls: Window,
  doors: Doormat,
  mounting: Shelf,
  cabinets: Counter,
  caulk: BathMat,
  assembly: LionInBox,
  gutters: FenceTop,
  fences: GatePost,
};

/** Where the lion has settled: a corner of the room or the yard this service works in. */
export default function LionCorner({ slug }) {
  const Corner = CORNERS[slug];
  return (
    <svg className="house-art" viewBox="0 0 400 384" aria-hidden="true">
      <Corner />
    </svg>
  );
}
