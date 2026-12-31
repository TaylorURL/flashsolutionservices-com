import { Sideboard } from '../../../components/scenes/Furnishings';
import Room from '../../../components/scenes/Room';

function Crack() {
  return (
    <g>
      <path
        className="f-cavity thin"
        d="M452 -4L440 40L458 74L436 112L446 142L418 178L404 214L410 180L434 140L424 110L446 72L428 38L440 -4Z"
      />
      <path
        className="crack"
        d="M458 74L490 88L502 112M436 112L408 122L396 112M418 178L388 184M404 214L392 238"
      />
    </g>
  );
}

function Tape() {
  return (
    <g>
      <path className="shade bare" d="M446 167L528 161L530 197L448 204Z" />
      <path className="f-tape" d="M442 161L447 167L441 174L447 181L441 188L446 195L528 189V155Z" />
      <path className="seam-light" d="M452 169L522 164M452 179L522 174M452 188L522 183" />
    </g>
  );
}

/** Someone at the wall, seen from behind, one hand on the tape and the roll in the other. */
function Neighbor() {
  return (
    <g>
      <path className="shade bare" d="M560 560H716L742 546H584Z" />
      <path
        className="f-trim"
        d="M578 532H616V558H562Q560 544 578 540ZM642 532H680V540Q698 544 696 558H642Z"
      />
      <path className="thin" d="M562 551H616M642 551H696" />
      <path
        className="f-slate"
        d="M572 356H686L692 450L684 540H640L634 410H626L618 540H574L566 450Z"
      />
      <path
        className="thin"
        d="M582 378H616V408L599 418L582 408ZM642 378H676V408L659 418L642 408ZM629 360V410"
      />

      <g transform="translate(0 -36)">
        <path
          className="f-rust"
          d="M664 262Q692 268 700 300L718 378L712 412L686 416L682 384L664 322Z"
        />
        <path className="f-clay" d="M688 412L712 408Q720 424 710 436Q694 442 686 430Z" />
        <circle className="f-tape" cx="708" cy="448" r="25" />
        <circle className="f-card thin" cx="708" cy="448" r="14" />
        <circle className="f-slate thin" cx="708" cy="448" r="9" />
        <path className="f-clay thin" d="M698 420Q712 416 716 428L712 444Q704 448 700 440Z" />

        <path className="f-clay" d="M612 218H648V268H612Z" />
        <path
          className="f-rust"
          d="M608 254Q630 266 652 254Q682 260 690 286Q684 340 690 402Q630 416 568 402Q574 340 568 286Q578 260 608 254Z"
        />
        <path className="thin" d="M608 254Q630 278 652 254M569 390Q630 404 689 390" />
        <path className="seam" d="M630 280V392M590 340Q600 352 596 372M668 330Q660 348 666 370" />

        <path
          className="f-clay"
          d="M588 172Q576 190 580 200L574 210L582 214Q584 232 604 232L624 222V170Z"
        />
        <path className="thin" d="M588 194L594 193M584 222L592 221" />
        <path
          className="f-ink"
          d="M590 176Q588 138 628 136Q674 138 674 184Q676 220 662 240Q640 248 616 240Q612 222 606 206Q600 196 604 182Q598 174 590 176Z"
        />
        <circle className="f-ink" cx="646" cy="126" r="20" />
        <path className="sheen-line" d="M636 152Q656 158 660 180M640 116Q650 112 656 120" />
        <path className="f-clay thin" d="M606 190Q616 186 617 197Q616 207 607 206Z" />

        <path
          className="f-rust"
          d="M572 268Q594 258 604 280Q606 300 592 316L560 342Q540 350 528 334Q518 318 518 296L514 258L544 252L552 296Z"
        />
        <path className="seam" d="M560 332Q548 326 546 312M588 282Q592 296 584 308" />
        <path className="f-rust" d="M510 246L545 240L548 258L513 265Z" />
        <path
          className="f-clay"
          d="M514 246L510 226L494 212Q488 204 497 202L508 206L502 190Q501 182 509 184L515 198L514 182Q516 175 523 180L526 197L529 184Q534 178 538 186L538 202L543 194Q550 192 550 200L544 222L542 241Z"
        />
        <path className="thin" d="M515 198L518 210M526 197L527 209M538 202L536 212" />
      </g>
    </g>
  );
}

function Notepad() {
  return (
    <g>
      <path className="shade bare" d="M250 566H470L488 554H262Z" />
      <path className="f-oak-dark" d="M272 470H290L284 562H272ZM440 470H458V562H446Z" />
      <path className="f-oak" d="M246 452H484V474H246Z" />
      <path className="seam" d="M256 460Q340 468 474 459" />
      <path className="f-trim" d="M300 448L318 380H410L398 448Z" />
      <path className="f-ink thin" d="M316 372H414L411 384H313Z" />
      <path className="thin" d="M326 398H388M322 412H372M318 426H380" />
      <path className="f-tape bare" d="M312 394h8v8h-8zM308 408h8v8h-8z" />
      <path className="f-lamp thin" d="M416 446L464 432L466 439L418 453L408 452Z" />
      <path className="f-rust thin" d="M456 434L464 432L466 439L458 441.5Z" />
    </g>
  );
}

export default function ListStep() {
  return (
    <>
      <Room paint="f-fern" />
      <Crack />
      <Sideboard />
      <Notepad />
      <Tape />
      <Neighbor />
    </>
  );
}
