import { Bookcase, CurtainWindow, Picture, PlainDoor, Sideboard } from './Furnishings';
import Room from './Room';
import { PaintCan } from '../tools/Tools';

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

function Armchair() {
  return (
    <g>
      <path className="shade bare" d="M612 532H904L930 514H640Z" />
      <path className="f-oak-dark" d="M650 506H668L664 536H655ZM876 506H894L889 536H880Z" />
      <path className="f-rust" d="M690 300Q690 246 742 242H802Q854 246 854 300V480H690Z" />
      <path className="seam" d="M716 268Q708 300 712 380M772 250V380M828 268Q836 300 832 380" />
      <circle className="f-ink bare" cx="772" cy="300" r="3.5" />
      <path className="f-rust" d="M690 400H854V446H690Z" />
      <path className="f-rust" d="M690 446H854V512H690Z" />
      <path className="f-butter" d="M716 332L778 312L802 388L736 408Z" />
      <path className="seam" d="M730 328L752 402M746 322L768 396M762 318L784 392" />
      <path className="f-rust" d="M636 370Q636 340 666 340T698 370V512H636Z" />
      <path className="thin" d="M650 372Q650 354 666 354T684 372V504" />
      <path className="shade bare" d="M684 372V510H697V370Q694 352 682 346Q688 360 684 372Z" />
      <path className="f-rust" d="M846 370Q846 340 876 340T908 370V512H846Z" />
      <path className="thin" d="M860 372Q860 354 876 354T894 372V504" />
      <path className="shade bare" d="M894 372V510H907V370Q904 352 892 346Q898 360 894 372Z" />
    </g>
  );
}

export default function WallScene({ fixed, wide }) {
  return (
    <>
      <Room paint="f-fern" />
      {wide && (
        <>
          <Bookcase x={-352} y={512} />
          <PlainDoor x={-130} paint="f-butter" />
          <CurtainWindow x={974} y={66} />
          <PlainDoor x={1240} paint="f-butter" />
        </>
      )}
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
