import CutFrame from './CutFrame';
import RoomShell from './RoomShell';

function BoxedBed() {
  return (
    <g>
      <g transform="rotate(7 78 206)">
        <rect className="f-linen" x="74" y="92" width="25" height="112" rx="6" />
        <path className="thin" d="M80 94V202M93 94V202" />
        <path className="seam" d="M80 114h13M80 136h13M80 158h13M80 180h13" />
      </g>
      <path className="shade bare" d="M118 208H246L262 194H270L254 212H118Z" />
      <path className="f-card" d="M118 160L136 146H258L240 160Z" />
      <path className="f-card-dark" d="M240 160L258 146V192L240 208Z" />
      <path className="f-card" d="M118 160H240V208H118Z" />
      <path className="f-card-tape thin" d="M173 160L190 146H199L182 160V176H173Z" />
      <path d="M194 197V176M194 190H228V197M228 190V183M198 190V185Q198 183 201 183H208V190" />
      <path
        className="thin"
        d="M130 192V178M126 182L130 177L134 182M143 192V178M139 182L143 177L147 182M125 196H148"
      />
      <path className="f-oak" d="M264 206L280 126L286 127L271 208Z" />
      <path className="f-oak" d="M276 208L288 128L294 129L283 210Z" />
      <path className="f-trim thin" d="M150 217L160 210H184L176 217Z" />
      <path className="seam" d="M160 215L165 211.5M166 215L171 211.5" />
    </g>
  );
}

function BuiltBed() {
  return (
    <g>
      <path className="shade bare" d="M76 208H264L270 212H70Z" />
      <path className="f-oak" d="M86 178H254V192H86Z" />
      <path className="f-linen" d="M88 158H250V178H88Z" />
      <path className="f-linen" d="M91 158Q88 141 98 140Q112 137 122 142Q128 146 125 158Z" />
      <path className="seam" d="M97 146Q108 143 117 148" />
      <path
        className="f-rust"
        d="M132 150Q190 144 244 150Q254 152 253 162V188Q244 192 234 188T214 188T194 188T174 188T154 188T134 187Z"
      />
      <path className="f-linen thin" d="M132 150Q141 149 150 148.5L152 188Q143 191 134 187Z" />
      <path
        className="seam"
        d="M176 154Q180 170 176 184M206 153Q212 168 208 184M234 154Q238 170 234 184"
      />
      <path className="f-oak" d="M76 104Q76 100 80 100H84Q88 100 88 104V208H76Z" />
      <path className="f-oak" d="M252 142Q252 138 256 138H260Q264 138 264 142V208H252Z" />
      <path className="seam" d="M80 106V204M258 144V204" />
    </g>
  );
}

export default function Bedroom({ fixed }) {
  return (
    <>
      <RoomShell left={12} right={418} inset={26} paint="f-clay" floor="f-oak" boards={15} />
      <path className="light bare" d="M282 180H350L330 218H240Z" />

      <rect className="f-trim" x="278" y="42" width="76" height="80" />
      <rect className="f-sky thin" x="284" y="48" width="64" height="68" />
      <path
        className="f-leaf bare"
        d="M284.6 116V100Q296 90 306 99Q318 86 332 97Q342 92 347.4 98V115.4H284.6Z"
      />
      <path className="glow bare" d="M292 48H308L290 82H284.6V62Z" />
      <path className="thin" d="M316 48V116M284 82H348" />
      <path className="f-trim" d="M272 122H360V128H272Z" />
      <path
        className="f-linen"
        d="M268 38H292Q290 80 280 104Q286 130 284 162H266Q270 100 268 38Z"
      />
      <path
        className="f-linen"
        d="M364 38H340Q342 80 352 104Q346 130 348 162H366Q362 100 364 38Z"
      />
      <path
        className="seam"
        d="M275 40Q276 90 273 160M284 40Q282 80 276 104M357 40Q356 90 359 160M348 40Q350 80 356 104"
      />
      <path d="M260 37H372" />
      <circle className="f-ink" cx="259" cy="37" r="2.5" />
      <circle className="f-ink" cx="373" cy="37" r="2.5" />

      <rect className="f-oak-dark" x="120" y="52" width="46" height="36" />
      <rect className="f-trim thin" x="124" y="56" width="38" height="28" />
      <path className="f-sage thin" d="M124 78Q134 64 143 74Q151 66 162 76V84H124Z" />
      <circle className="f-rust thin" cx="152" cy="63" r="3.5" />
      <rect className="f-oak-dark" x="176" y="58" width="26" height="30" />
      <rect className="f-trim thin" x="180" y="62" width="18" height="22" />
      <path className="thin" d="M189 82V68M189 74Q183 73 183 67M189 77Q195 76 195 70" />

      <rect className="f-oak-dark" x="288" y="142" width="86" height="42" />
      <path className="f-oak-dark" d="M284 137H378V143H284ZM292 184V191M370 184V191" />
      <path
        className="thin"
        d="M293 147H329V161H293ZM333 147H369V161H333ZM293 165H329V179H293ZM333 165H369V179H333Z"
      />
      <path d="M308 154h6M348 154h6M308 172h6M348 172h6" />
      <path
        className="f-leaf thin"
        d="M352 126Q340 122 338 108Q350 110 352 122Q350 106 356 98Q362 108 355 122Q360 110 370 111Q368 123 355 126Z"
      />
      <path className="f-trim" d="M345 125H363L360 137H348Z" />
      <path className="f-rust thin" d="M298 133H324V137H298Z" />
      <path className="f-sky thin" d="M301 129H321V133H301Z" />

      <rect className="f-oak-dark" x="41" y="150" width="28" height="35" />
      <path className="f-oak-dark" d="M38 146H72V151H38Z" />
      <path className="thin" d="M45 155H65V166H45Z" />
      <path d="M53 160.5h4M44 185v5M66 185v5" />
      <path className="f-trim" d="M52 146Q46 138 53 130H57Q64 138 58 146Z" />
      <path className="f-lamp" d="M48 112H62L68 130H42Z" />

      <ellipse className="f-sage" cx="172" cy="209" rx="122" ry="8" />
      <ellipse className="seam" cx="172" cy="209" rx="112" ry="5.5" />
      {fixed ? <BuiltBed /> : <BoxedBed />}
      <CutFrame />
    </>
  );
}
