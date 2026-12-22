import { Picture } from './Furnishings';
import Room from './Room';
import { PaintCan } from './Tools';

function Hole() {
  return (
    <g>
      <path
        className="crack"
        d="M356 168L330 142L318 146L296 118M330 142L334 122M470 170L498 136L492 112L512 88M498 136L520 134M352 262L326 286L332 312L314 338M478 262L512 276L526 268L554 288M418 292L414 322L424 340"
      />
      <path
        className="f-trim"
        d="M344 200L356 164L380 160L398 142L430 148L452 146L468 166L484 172L482 204L492 226L478 252L482 270L452 278L436 296L408 286L384 292L372 270L348 264L352 236L338 222Z"
      />
      <path
        className="f-stone thin"
        d="M354 204L364 174L386 170L402 154L430 158L448 156L460 174L474 180L472 206L480 226L466 246L468 262L446 266L432 282L408 274L390 280L380 260L358 254L362 234L350 220Z"
      />
      <path
        className="f-cavity thin"
        d="M364 208L374 184L392 180L406 166L428 170L444 168L452 184L462 190L460 208L468 226L454 242L456 252L440 256L428 268L410 262L396 266L388 250L370 244L374 230L362 220Z"
      />
      <path
        className="f-lumber thin"
        d="M394 179L406 166L428 170L434 169V262L428 268L410 262L396 266L394 260Z"
      />
      <path className="seam" d="M404 172Q400 210 406 262M414 170V262M424 172Q428 214 423 264" />
      <path className="shade bare" d="M394 179L406 166L428 170L434 169V184Q412 180 394 192Z" />
      <path className="f-trim" d="M448 268L482 262L498 282Q500 306 484 318Q486 296 470 288Z" />
      <path className="shade bare" d="M470 288Q486 296 484 318Q494 310 497 296Q488 284 476 282Z" />
      <path className="f-trim" d="M352 176L342 156Q326 150 318 164Q332 164 334 178L346 194Z" />
    </g>
  );
}

function Debris() {
  return (
    <g>
      <path
        className="f-trim bare"
        d="M296 520Q330 500 372 506Q410 490 452 504Q500 502 520 520Q470 540 400 536Q330 540 296 520Z"
      />
      <path
        className="f-trim"
        d="M336 514L352 494L378 500L374 516L350 522ZM398 518L412 502L442 506L438 524L410 528Z"
      />
      <path className="thin" d="M378 500L384 505L380 520L374 516M442 506L448 511L444 527L438 524" />
      <path
        className="f-trim thin"
        d="M306 534L316 526L326 534L318 541ZM462 512L474 506L482 514L470 520ZM384 540L392 533L402 541ZM358 428L372 416L390 420L394 428ZM430 428L438 420L448 428Z"
      />
      <path
        className="f-ink bare"
        d="M334 532h3v3h-3zM422 540h3v3h-3zM490 526h3v3h-3zM280 526h3v3h-3z"
      />
    </g>
  );
}

function Sideboard() {
  return (
    <g>
      <path className="shade bare" d="M-10 524H214L236 512H190Z" />
      <path className="f-ink" d="M168 478H184L180 526H172Z" />
      <path className="f-oak-dark" d="M-10 336H196V480H-10Z" />
      <path className="thin" d="M-10 352H90V466H-10M104 352H182V466H104Z" />
      <path className="seam" d="M0 372Q46 380 90 370M0 404Q40 396 90 406M0 440Q50 448 90 438" />
      <path className="seam" d="M104 376Q146 384 182 374M104 412Q140 404 182 414M104 444H182" />
      <circle className="f-lamp thin" cx="80" cy="408" r="5" />
      <circle className="f-lamp thin" cx="114" cy="408" r="5" />
      <path className="f-oak-dark" d="M-10 322H206V338H-10Z" />
      <path className="f-slate" d="M52 322Q24 288 58 252H88Q122 288 94 322Z" />
      <path className="seam-light" d="M54 306Q44 286 60 264" />
      <path className="f-steel thin" d="M66 252V236H80V252Z" />
      <path className="f-linen" d="M30 238L50 134H96L116 238Z" />
      <path className="seam" d="M58 142L46 230M73 142V230M88 142L100 230" />
      <path className="light bare" d="M34 234L52 138H94L112 234Z" />
      <path className="f-rust thin" d="M130 306H192V322H130Z" />
      <path className="f-butter thin" d="M136 292H186V306H136Z" />
      <path className="f-sky thin" d="M132 280H178V292H132Z" />
      <path className="thin" d="M138 306V322M180 292V306" />
    </g>
  );
}

function Armchair() {
  return (
    <g>
      <path className="shade bare" d="M612 532H800V514H640Z" />
      <path className="f-oak-dark" d="M650 506H668L664 536H655Z" />
      <path className="f-rust" d="M690 300Q690 246 742 242H810V480H690Z" />
      <path className="seam" d="M716 268Q708 300 712 380M762 250V380" />
      <circle className="f-ink bare" cx="762" cy="300" r="3.5" />
      <path className="f-rust" d="M690 400H810V446H690Z" />
      <path className="f-rust" d="M690 446H810V512H690Z" />
      <path className="f-butter" d="M716 332L778 312L802 388L736 408Z" />
      <path className="seam" d="M730 328L752 402M746 322L768 396M762 318L784 392" />
      <path className="f-rust" d="M636 370Q636 340 666 340T698 370V512H636Z" />
      <path className="thin" d="M650 372Q650 354 666 354T684 372V504" />
      <path className="shade bare" d="M684 372V510H697V370Q694 352 682 346Q688 360 684 372Z" />
    </g>
  );
}

export default function WallScene({ fixed }) {
  return (
    <>
      <Room paint="f-fern" />
      <Sideboard />
      {fixed ? (
        <>
          <Picture x={311} y={124} />
          <path
            className="f-linen"
            d="M296 548Q330 520 390 524Q470 510 560 526Q600 536 576 552Q480 574 390 564Q320 572 296 548Z"
          />
          <path
            className="seam"
            d="M330 548Q380 534 420 546M470 530Q520 536 548 548M360 558Q420 552 460 560"
          />
          <PaintCan x={440} y={542} paint="f-fern" />
        </>
      ) : (
        <>
          <Hole />
          <Picture x={452} y={334} turn={5} />
          <Debris />
        </>
      )}
      <Armchair />
    </>
  );
}
