import CutFrame from './CutFrame';
import RoomShell from './RoomShell';

function DrywallHole() {
  return (
    <g>
      <path
        className="crack"
        d="M88 72L76 62L70 64M124 70L134 58L132 50M92 96L82 104L84 112M124 94L138 99L144 95"
      />
      <path
        className="f-trim"
        d="M84 80L90 68L99 71L106 62L118 66L125 63L129 76L126 86L131 94L118 98L110 104L102 97L90 99L92 90Z"
      />
      <path
        className="f-cavity thin"
        d="M89 81L93 72L101 75L107 67L117 70L122 68L125 77L121 86L126 92L116 94L110 99L103 93L94 95L96 88Z"
      />
      <path className="f-lumber thin" d="M103 73.5L107 67L114 69V95.5L110 99L103 93Z" />
      <path
        className="f-trim thin"
        d="M78 210L84 205L90 209L86 213ZM96 214L101 209L107 214ZM112 208L117 206L119 210Z"
      />
      <path className="f-trim thin" d="M100 158L105 153L111 158Z" />
    </g>
  );
}

function FloorTV() {
  return (
    <g>
      <rect className="f-steel" x="312" y="68" width="32" height="26" />
      <path className="thin" d="M320 68V94M336 68V94" />
      <path
        className="f-ink bare"
        d="M315 72h2v2h-2zM339 72h2v2h-2zM315 88h2v2h-2zM339 88h2v2h-2z"
      />
      <path d="M368 206Q384 214 392 206T380 194Q372 196 378 203" />
      <g transform="rotate(-7 280 212)">
        <rect className="f-ink" x="276" y="152" width="100" height="58" rx="2" />
        <rect className="f-screen bare" x="280" y="156" width="92" height="49" />
        <path className="sheen bare" d="M300 156H322L296 205H280V194Z" />
      </g>
    </g>
  );
}

function WallTV() {
  return (
    <g>
      <path className="shade bare" d="M280 62H384V122H280Z" />
      <rect className="f-ink" x="276" y="56" width="104" height="61" rx="2" />
      <rect className="f-screen bare" x="280" y="60" width="96" height="52" />
      <path className="sheen bare" d="M302 60H326L298 112H280V101Z" />
    </g>
  );
}

export default function LivingRoom({ wallFixed, screenFixed }) {
  return (
    <>
      <RoomShell left={12} right={418} inset={26} paint="f-fern" floor="f-oak" boards={15} />

      <rect className="f-trim" x="226" y="38" width="40" height="92" />
      <rect className="f-sky thin" x="231" y="43" width="30" height="82" />
      <path className="f-leaf bare" d="M231.6 124.4V104Q240 96 246 103Q252 94 260.4 101V124.4Z" />
      <path className="glow bare" d="M236 43H250L231.6 78V52Z" />
      <path className="thin" d="M231 84H261" />
      <path className="f-trim" d="M221 130H271V136H221Z" />
      <path className="light bare" d="M226 180H262L238 218H190Z" />

      <rect className="f-oak-dark" x="156" y="54" width="48" height="40" />
      <rect className="f-trim thin" x="160" y="58" width="40" height="32" />
      <path className="f-butter thin" d="M160 58H200V80Q188 70 178 78T160 78Z" />
      <path className="f-clay thin" d="M160 78Q170 74 178 78T200 80V90H160Z" />

      <path className="f-butter" d="M66 194H232L246 215H52Z" />
      <path className="seam" d="M71 197H227L238 212H59Z" />

      <path className="shade bare" d="M54 200H206L212 206H48Z" />
      <path d="M62 194V203M198 194V203" />
      <path className="f-rust" d="M64 160V134Q64 124 74 124H186Q196 124 196 134V160Z" />
      <path className="thin" d="M130 124V160" />
      <path className="f-rust" d="M64 160H130V178H64ZM130 160H196V178H130Z" />
      <path className="f-rust" d="M64 178H196V194H64Z" />
      <path
        className="f-rust"
        d="M50 152Q50 144 58 144T66 152V195H50ZM194 152Q194 144 202 144T210 152V195H194Z"
      />
      <path className="f-butter" d="M70 138L88 134L93 155L75 160Z" />
      <path className="seam" d="M76 137L81 158M82 135.5L87 156.5" />
      <path
        className="f-ink"
        d="M148 160Q146 149 156 147Q168 143 176 150Q184 146 182 141L187 144L191 141Q194 149 188 154Q186 160 180 160Z"
      />
      <path className="sheen-line" d="M156 152Q163 149 168 154" />

      <path
        className="f-oak-dark"
        d="M272 152H384V158H272ZM276 158H380V184H276ZM280 184V192M376 184V192"
      />
      <path className="thin" d="M281 162H326V180H281ZM330 162H375V180H330Z" />
      <path d="M320 169v4M336 169v4" />
      <path
        className="f-leaf thin"
        d="M368 134Q356 130 356 116Q367 119 368 130Q366 112 372 106Q378 116 371 130Q376 118 386 120Q384 132 371 135Z"
      />
      <path className="f-trim" d="M361 134H379L376 152H364Z" />
      <path className="f-rust thin" d="M284 134H289V152H284Z" />
      <path className="f-butter thin" d="M289 137H295V152H289Z" />
      <path className="f-trim thin" d="M295 132H300V152H295Z" />

      {wallFixed ? <path className="fresh-paint bare" d="M74 54H140V108H74Z" /> : <DrywallHole />}
      {screenFixed ? <WallTV /> : <FloorTV />}
      <CutFrame foundation joined />
    </>
  );
}
