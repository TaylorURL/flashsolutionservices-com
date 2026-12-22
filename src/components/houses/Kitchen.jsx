import CutFrame from './CutFrame';
import RoomShell from './RoomShell';

function CabinetDoor({ x, knob }) {
  return (
    <g>
      <rect className="f-sage" x={x} y="36" width="42" height="60" />
      <rect className="thin" x={x + 7} y="43" width="28" height="46" />
      <circle className="f-steel thin" cx={x + knob} cy="86" r="2.5" />
    </g>
  );
}

function OpenCabinet() {
  return (
    <g>
      <path className="f-oak-dark" d="M88 36H130V96H88Z" />
      <path className="shade bare" d="M88 36H130V42H94V96H88Z" />
      <path className="f-oak thin" d="M88 65H130V68H88Z" />
      <path className="f-trim thin" d="M108 62H127V65H108ZM109 59H126V62H109ZM110 56H125V59H110Z" />
      <path className="f-lamp thin" d="M97 56H105V65H97Z" />
      <path className="f-rust thin" d="M114 82H126V96H114Z" />
      <path className="f-trim thin" d="M98 86H110V96H98Z" />
      <path className="f-steel thin" d="M86 39h7v6h-7ZM86 88h7v6h-7Z" />
      <g transform="rotate(17 90 38)">
        <CabinetDoor x={88} knob={37} />
      </g>
    </g>
  );
}

function StuckDoor() {
  return (
    <g>
      <path className="f-cavity" d="M331 62H385V178H331Z" />
      <path className="f-oak-dark thin" d="M331 80H385V84H331Z" />
      <path className="thin on-cavity" d="M343 84V90Q343 93 346 93" />
      <path className="f-lamp thin" d="M336 98L343 92L352 98L355 150H334Z" />
      <path className="seam" d="M331 178H385" />
      <path
        className="scrape"
        d="M329 185Q332 197 348 204M334 182Q338 192 350 198M340 181Q343 187 352 192"
      />
      <path className="f-rust" d="M386 61V179L356 200V57Z" />
      <path className="thin" d="M380 72V108L363 112V70ZM380 118V166L363 177V122Z" />
      <path
        className="f-card-dark bare"
        d="M357 58L372 59.5L370 65L365 62L357 66ZM357 199L370 190L366 187L357 191Z"
      />
      <circle className="f-steel" cx="361" cy="130" r="3.5" />
      <path className="scrape" d="M352 50L348 45M359 49L358 42M366 50L369 44" />
    </g>
  );
}

function ShutDoor() {
  return (
    <g>
      <rect className="f-rust" x="331" y="62" width="54" height="116" />
      <path
        className="thin"
        d="M338 70H355V108H338ZM361 70H378V108H361ZM338 118H355V168H338ZM361 118H378V168H361Z"
      />
      <circle className="f-steel" cx="337" cy="113" r="3.5" />
    </g>
  );
}

export default function Kitchen({ cabinetFixed, doorFixed }) {
  return (
    <>
      <RoomShell left={12} right={286} inset={24} paint="f-butter" floor="f-check" boards={9} />
      <path className="seam" d="M29 188H269M20 202H278" />
      <RoomShell left={296} right={418} inset={16} paint="f-plaster" floor="f-oak" boards={5} />

      <path className="f-tile thin" d="M36 100H206V128H36Z" />
      <path
        className="grout"
        d="M36 109H206M36 118H206M50 100V109M70 100V109M90 100V109M110 100V109M130 100V109M150 100V109M170 100V109M190 100V109M60 109V118M80 109V118M100 109V118M120 109V118M140 109V118M160 109V118M180 109V118M200 109V118M50 118V128M70 118V128M90 118V128M110 118V128M130 118V128M150 118V128M170 118V128M190 118V128"
      />

      <path className="f-sage" d="M42 32H132V36H42ZM44 36H130V96H44Z" />
      <CabinetDoor x={45} knob={37} />

      <rect className="f-trim" x="144" y="36" width="56" height="66" />
      <rect className="f-sky thin" x="149" y="41" width="46" height="56" />
      <path className="f-leaf bare" d="M149.6 96.4V84Q158 76 166 83Q178 72 194.4 84V96.4Z" />
      <path className="thin" d="M172 41V97" />
      <path className="f-linen" d="M146 39H198V56Q192 61 185 56T172 56T159 56T146 56Z" />
      <path className="seam" d="M159 41V54M172 41V54M185 41V54" />
      <path className="f-trim" d="M140 102H204V107H140Z" />

      <path className="f-sage" d="M38 134H206V184H38Z" />
      <path className="f-cavity thin" d="M42 184H206V189H42Z" />
      <path
        className="thin"
        d="M42 139H78V180H42ZM82 139H118V180H82ZM126 139H160V180H126ZM166 139H202V150H166ZM166 154H202V166H166ZM166 170H202V180H166Z"
      />
      <path d="M73 148v8M87 148v8M154 148v8M181 144.5h6M181 160h6M181 175h6" />
      <path className="f-oak" d="M34 127H208V134H34Z" />
      <path
        className="f-steel"
        d="M168 127V114Q168 106 175 106T182 114H178Q178 110 175 110T172 114V127Z"
      />
      <path className="f-rust" d="M52 126Q48 126 49 119Q50 111 60 111T71 119Q72 126 68 126Z" />
      <path d="M52 113Q60 100 68 113M71 117L77 113" />
      <circle className="f-rust thin" cx="101" cy="117" r="4" />
      <circle className="f-lamp thin" cx="109" cy="116" r="4.5" />
      <circle className="f-leaf thin" cx="116" cy="118" r="3.5" />
      <path className="f-trim" d="M93 119H123Q121 127 114 127H102Q95 127 93 119Z" />

      <path className="f-trim" d="M210 60Q210 56 214 56H252Q256 56 256 60V188H210Z" />
      <path d="M210 98H256M216 82V93M216 104V128" />
      <path className="shade bare" d="M248 57H255V187H248Z" />
      <path className="f-lamp thin" d="M228 110H240V124H228Z" />
      <path className="f-rust thin" d="M232 70H242V80H232Z" />
      <path className="f-cavity thin" d="M214 188H252V192H214Z" />
      <path className="f-card" d="M218 56V44H246V56Z" />

      <path className="f-rust" d="M112 198H190L200 211H108Z" />
      <path className="seam" d="M117 201H187L194 208H113Z" />

      {cabinetFixed ? <CabinetDoor x={88} knob={5} /> : <OpenCabinet />}

      <path className="f-sage" d="M334 186H384L394 214H322Z" />
      <path className="seam" d="M338 189H380L388 211H329Z" />
      <path className="f-trim" d="M324 55H392V178H385V62H331V178H324Z" />
      {doorFixed ? <ShutDoor /> : <StuckDoor />}
      <path className="f-oak-dark" d="M303 172H319L317 208H305Z" />
      <path d="M309 172L306 140Q305 134 310 134M314 172L315 146" />
      <path className="f-lamp thin" d="M313 172L312 148H318L317 172Z" />
      <CutFrame partition={286} foundation />
    </>
  );
}
