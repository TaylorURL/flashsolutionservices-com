import CutFrame from './CutFrame';
import RoomShell from './RoomShell';

function CrackedCaulk() {
  return (
    <g>
      <path
        className="f-grime bare"
        d="M56 134L62 126L74 130L83 123L96 130L110 127L118 131L134 122L146 130L160 126L170 131L184 125L196 134Z"
      />
      <path
        className="f-ink thin"
        d="M56 133L70 130L78 133L92 129L99 133L112 131L122 134L136 129L144 133L160 130L172 133L186 129L198 133L186 136L171 137L158 135L143 137L128 136L112 137L96 135L80 137Z"
      />
      <path className="f-trim thin" d="M88 131Q92 118 100 121Q106 125 100 128Q97 124 94 133Z" />
      <path className="f-trim thin" d="M150 133Q156 144 163 141Q166 137 161 136Q159 139 156 132Z" />
      <path className="thin" d="M84 129L80 118L84 110M136 129L141 116L137 106M172 131L178 120" />
    </g>
  );
}

export default function Bathroom({ fixed }) {
  return (
    <>
      <RoomShell left={12} right={418} inset={26} paint="f-mint" floor="f-tile" boards={13} />
      <path className="seam" d="M32 187H398M23 200H407" />

      <path className="f-trim thin" d="M222 122H392V169H222Z" />
      <path
        className="seam"
        d="M234 126V169M246 126V169M258 126V169M346 126V169M358 126V169M382 126V169"
      />
      <path className="f-trim thin" d="M222 118H392V124H222Z" />

      <rect className="f-tile" x="38" y="26" width="184" height="143" />
      <path
        className="grout"
        d="M38 44H222M38 62H222M38 80H222M38 98H222M38 116H222M38 134H222M62 26V44M98 26V44M134 26V44M170 26V44M206 26V44M44 44V62M80 44V62M116 44V62M152 44V62M188 44V62M62 62V80M98 62V80M134 62V80M170 62V80M206 62V80M44 80V98M80 80V98M116 80V98M152 80V98M188 80V98M62 98V116M98 98V116M134 98V116M170 98V116M206 98V116M44 116V134M80 116V134M116 116V134M152 116V134M188 116V134"
      />
      <path d="M60 60Q58 46 72 46Q80 46 80 53" />
      <path className="f-steel" d="M72 53H88L92 60H68Z" />
      <path className="f-steel" d="M56 108H72Q78 108 78 115H70Q70 113 66 113H56Z" />
      <circle className="f-steel" cx="62" cy="92" r="5" />

      <path className="f-basin" d="M54 134H206L216 144H44Z" />
      {fixed ? (
        <path className="f-trim thin" d="M52 130Q53 129 56 129H204Q208 129 208 131L209 136H51Z" />
      ) : (
        <CrackedCaulk />
      )}
      <path className="f-trim" d="M42 142H218Q223 142 223 147T218 152H42Q37 152 37 147T42 142Z" />
      <path className="f-trim" d="M44 152H216L212 206H48Z" />
      <path className="seam" d="M56 162H204L201 197H59Z" />
      <path className="shade bare" d="M44 153H216L215 158H45Z" />
      <path
        className="f-lamp thin"
        d="M110 142Q104 142 104 137Q104 133 110 134Q109 127 115 127Q121 128 119 134Q126 135 124 130Q130 134 126 140Q124 142 120 142Z"
      />
      <path className="f-rust bare" d="M109 130L105 131.5L109 133Z" />

      <path d="M34 33H232" />
      <path
        className="f-rust"
        d="M192 34H230Q234 120 238 196Q232 201 226 196T214 196T202 197T190 195Q194 120 192 34Z"
      />
      <path
        className="seam"
        d="M200 38Q201 120 198 194M209 38Q211 120 209 194M218 38Q221 120 221 194M225 38Q229 120 231 194"
      />
      <path className="thin" d="M194 30v7M203 30v7M212 30v7M221 30v7M228 30v7" />

      <path className="f-trim" d="M264 142H336V190H264Z" />
      <path className="thin" d="M269 148H298V185H269ZM302 148H331V185H302ZM294 164v6M306 164v6" />
      <path className="f-basin" d="M258 134H342V142H258Z" />
      <path className="f-trim" d="M278 134Q280 126 284 126H316Q320 126 322 134Z" />
      <path className="f-steel" d="M297 126V114Q297 110 301 110T305 114V117H302V126Z" />
      <circle className="f-oak-dark" cx="300" cy="72" r="31" />
      <circle className="f-sky" cx="300" cy="72" r="26" />
      <path className="glow bare" d="M290 48L308 47.5L282 91L276 82Z" />
      <path
        className="f-leaf thin"
        d="M330 120Q324 112 327 106Q332 110 332 118Q334 108 340 107Q340 116 334 121Z"
      />
      <path className="f-rust thin" d="M327 120H338L336 134H329Z" />

      <path className="f-trim" d="M352 126H386V156H352Z" />
      <path className="f-trim" d="M349 121H389V127H349Z" />
      <path className="f-steel thin" d="M356 131h7v3h-7Z" />
      <path className="f-trim" d="M354 164H384Q382 180 377 184V196H361V184Q356 180 354 164Z" />
      <ellipse className="f-trim" cx="369" cy="162" rx="18" ry="6.5" />
      <ellipse className="f-basin thin" cx="369" cy="162" rx="12" ry="3.8" />

      <circle className="thin" cx="367" cy="68" r="8" />
      <path className="f-lamp" d="M357 73H377V106H357Z" />
      <path className="seam" d="M357 98H377M357 101H377M364 75V96" />
      <circle className="f-steel thin" cx="367" cy="60" r="3" />

      <path className="f-sage" d="M250 201H330L338 213H246Z" />
      <path className="seam" d="M254 204H329L334 210H251Z" />
      <CutFrame />
    </>
  );
}
