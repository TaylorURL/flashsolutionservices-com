import Room from './Room';

/** The bed's headboard, placed by the middle of its feet. */
function Headboard({ x, y, turn = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`}>
      <path
        className="f-oak"
        d="M-210 -300Q-210 -314 -196 -314H-184Q-170 -314 -170 -300V0H-210ZM170 -300Q170 -314 184 -314H196Q210 -314 210 -300V0H170Z"
      />
      <path className="f-oak" d="M-170 -286Q0 -336 170 -286V-250Q0 -300 -170 -250Z" />
      <path className="f-oak" d="M-170 -110H170V-76H-170Z" />
      <path
        className="f-oak thin"
        d="M-138 -258L-108 -265V-110H-138ZM-72 -271L-42 -274V-110H-72ZM-15 -275H15V-110H-15ZM42 -274L72 -271V-110H42ZM108 -265L138 -258V-110H108Z"
      />
      <path
        className="seam"
        d="M-198 -296Q-190 -160 -198 -10M-182 -290V-20M182 -296Q190 -160 182 -10M198 -290V-20M-150 -276Q0 -318 150 -276M-150 -96Q0 -88 150 -98"
      />
    </g>
  );
}

function MadeBed() {
  return (
    <g>
      <path className="shade bare" d="M120 560H690L712 548H130Z" />
      <Headboard x={400} y={500} />
      <path
        className="f-linen"
        d="M196 372Q190 306 214 304Q296 290 378 304Q396 308 390 374Q296 392 196 372ZM410 374Q404 308 422 304Q504 290 586 304Q610 306 604 372Q504 392 410 374Z"
      />
      <path
        className="seam"
        d="M212 322Q240 334 262 328M360 318Q346 340 352 360M426 322Q456 334 478 328M578 318Q564 340 570 360"
      />
      <path className="f-linen" d="M190 378Q400 356 610 378L622 414Q400 392 178 414Z" />
      <path
        className="f-rust"
        d="M182 402Q400 380 618 402L656 500V540Q600 552 560 542T480 544T400 542T320 544T240 542T144 540V500Z"
      />
      <path className="f-butter thin" d="M182 402Q400 380 618 402L627 424Q400 402 173 424Z" />
      <path
        className="shade bare"
        d="M146 500Q400 484 654 500V538Q600 550 560 541T480 543T400 541T320 543T240 541T146 538Z"
      />
      <path className="thin" d="M146 500Q400 484 654 500" />
      <path
        className="seam"
        d="M256 420Q240 460 232 494M400 410V488M544 420Q560 460 568 494M200 508Q196 524 200 538M320 500V540M480 500V540M600 508Q604 524 600 538"
      />
      <path
        className="f-oak"
        d="M132 474Q132 466 140 466H156Q164 466 164 474V566H132ZM636 474Q636 466 644 466H660Q668 466 668 474V566H636Z"
      />
      <path className="f-oak" d="M164 528H636V560H164Z" />
      <path className="seam" d="M142 476V560M654 476V560M180 545Q400 539 620 547" />
    </g>
  );
}

function Mattress() {
  return (
    <g transform="rotate(-6 150 486)">
      <path className="shade bare" d="M232 170H252V486H232Z" />
      <rect className="f-linen" x="146" y="150" width="90" height="336" rx="14" />
      <path className="thin" d="M160 152V484M222 152V484" />
      <path
        className="seam"
        d="M160 196H222M160 244H222M160 292H222M160 340H222M160 388H222M160 436H222"
      />
    </g>
  );
}

function OpenBox() {
  return (
    <g>
      <path className="shade bare" d="M226 566H600L644 536H560Z" />
      <path className="f-card-dark" d="M254 404H574L606 372H290Z" />
      <path className="f-cavity thin" d="M264 402H572L596 380H296Z" />
      <path
        className="f-oak"
        d="M306 398L250 212L276 204L336 398ZM350 398L322 186L349 182L380 398ZM470 398L520 196L546 202L500 398Z"
      />
      <path className="f-lumber" d="M404 398L416 226L442 228L432 398Z" />
      <path className="seam" d="M266 226L314 386M338 200L362 388M532 214L488 388M428 240L420 388" />
      <path
        className="f-ink bare"
        d="M262 222h5v5h-5zM334 198h5v5h-5zM530 212h5v5h-5zM427 238h5v5h-5z"
      />
      <path
        className="f-card"
        d="M254 404L196 366L228 344L290 372ZM574 404L650 380L668 346L606 372Z"
      />
      <path className="f-card" d="M254 404H574V566H254Z" />
      <path className="f-card-dark" d="M574 404L606 372V530L574 566Z" />
      <path className="f-card" d="M254 404H574L590 440H238Z" />
      <path className="shade bare" d="M256 440H572V450H256Z" />
      <path
        className="f-card-tape thin"
        d="M392 440H436V472L428 466L420 474L410 466L402 473L392 467Z"
      />
      <path d="M452 544V488M452 524H546V544M546 524V506M462 524V508Q462 500 470 500H494V524" />
      <path
        className="thin"
        d="M280 542V508M272 516L280 506L288 516M312 542V508M304 516L312 506L320 516M268 550H324"
      />
    </g>
  );
}

function LooseParts() {
  return (
    <g>
      <path className="f-trim" d="M86 548L178 534L212 568L112 584Z" />
      <path
        className="thin"
        d="M120 556L160 550L172 562L130 569ZM112 553L118 575M184 548L194 558"
      />
      <path className="shade bare" d="M640 578H734L744 570H650Z" />
      <path
        className="f-sky"
        d="M644 520Q640 512 650 510H716Q726 512 722 520L730 574Q684 584 636 574Z"
      />
      <path className="f-rust thin" d="M644 508H722V520H644Z" />
      <path
        className="f-steel thin"
        d="M656 556L672 548L675 554L659 562ZM682 566L700 562L701 568L684 572ZM690 546L704 552L701 558L687 552ZM660 570L672 566L674 572L662 575Z"
      />
      <circle className="f-steel thin" cx="712" cy="564" r="5" />
      <circle className="f-steel thin" cx="680" cy="544" r="5" />
      <path className="glow bare" d="M654 526H664L658 566H648Z" />
      <path className="cable" d="M606 586H636Q642 586 642 580V572" />
    </g>
  );
}

function Nightstand() {
  return (
    <g>
      <path className="shade bare" d="M676 530H800V518H690Z" />
      <path className="f-oak-dark" d="M694 498H708L705 532H697ZM786 498H800V532H789Z" />
      <path className="f-oak-dark" d="M686 402H812V500H686Z" />
      <path className="thin" d="M700 416H806V452H700ZM700 460H806V490H700Z" />
      <circle className="f-lamp thin" cx="752" cy="434" r="5" />
      <circle className="f-lamp thin" cx="752" cy="475" r="5" />
      <path className="f-oak-dark" d="M676 390H812V404H676Z" />
      <path className="f-sage" d="M734 390Q712 362 738 332H764Q790 362 768 390Z" />
      <path className="f-steel thin" d="M745 332V318H757V332Z" />
      <path className="f-butter" d="M700 320L720 236H782L802 320Z" />
      <path className="light bare" d="M705 317L723 239H780L797 317Z" />
      <path className="seam" d="M730 244L720 312M751 244V312M772 244L782 312" />
      <path className="f-rust thin" d="M684 378H722V390H684Z" />
    </g>
  );
}

function Window() {
  return (
    <g>
      <path className="f-trim" d="M-10 72H132V316H-10Z" />
      <path className="f-sky thin" d="M-10 86H118V302H-10Z" />
      <path className="f-leaf bare" d="M0 301V226Q30 200 56 222Q84 196 117 214V301Z" />
      <path className="glow bare" d="M0 87H74L0 226Z" />
      <path className="thin" d="M54 86V302M0 190H118" />
      <path className="f-trim" d="M-10 312H142V328H-10Z" />
      <path className="f-linen" d="M144 60H88Q92 170 116 230Q104 300 108 384H148Q138 220 144 60Z" />
      <path className="seam" d="M104 66Q108 170 128 230M124 66V380" />
      <path d="M0 58H158" />
      <circle className="f-ink bare" cx="160" cy="58" r="6" />
    </g>
  );
}

export default function AssemblyScene({ fixed }) {
  return (
    <>
      <Room paint="f-clay" horizon={470} />
      <Window />
      <Nightstand />
      {fixed ? (
        <>
          <path className="f-sage" d="M70 588Q60 556 100 546H700Q742 556 730 588Q400 604 70 588Z" />
          <path className="seam" d="M88 580Q84 560 108 554H692Q716 560 712 580" />
          <MadeBed />
        </>
      ) : (
        <>
          <Headboard x={440} y={494} turn={3} />
          <Mattress />
          <OpenBox />
          <LooseParts />
        </>
      )}
    </>
  );
}
