import { Plant } from './Furnishings';
import Room from './Room';

function Window() {
  return (
    <g>
      <path className="f-trim" d="M296 60H504V268H296Z" />
      <path className="f-sky thin" d="M312 76H488V252H312Z" />
      <path
        className="f-leaf bare"
        d="M313 251V204Q344 176 372 198Q404 168 436 194Q462 178 487 196V251Z"
      />
      <path className="glow bare" d="M330 77H410L313 214V100Z" />
      <path className="thin" d="M400 76V252M312 164H488" />
      <path className="f-linen" d="M304 64H496V112Q472 128 448 114T400 114T352 114T304 112Z" />
      <path className="seam" d="M352 70V108M400 70V108M448 70V108" />
      <path className="f-trim" d="M284 264H516V282H284Z" />
    </g>
  );
}

function PendantLamp() {
  return (
    <g>
      <path d="M400 -4V26" />
      <path className="light bare" d="M340 72L260 420H540L460 72Z" opacity="0.5" />
      <path className="f-rust" d="M334 72Q338 26 400 24Q462 26 466 72Z" />
      <ellipse className="f-lamp thin" cx="400" cy="73" rx="26" ry="8" />
      <path className="f-rust" d="M330 70H470V78H330Z" />
    </g>
  );
}

function OpenShelf() {
  return (
    <g>
      <path className="shade bare" d="M24 186H170V198H24Z" />
      <path className="f-trim thin" d="M34 140H70V170H34Z" />
      <path className="thin" d="M70 148Q82 148 80 156T70 162" />
      <path className="f-rust thin" d="M92 122H122V170H92Z" />
      <path className="f-oak thin" d="M89 112H125V124H89Z" />
      <path className="f-sky thin" d="M130 134H154V170H130Z" />
      <path className="f-oak thin" d="M127 126H157V136H127Z" />
      <path className="f-oak" d="M14 170H166V186H14Z" />
    </g>
  );
}

/** The worker from the waist up, looking down at the list with one hand on it. */
function SeatedWorker() {
  return (
    <g>
      <path
        className="f-oak-dark"
        d="M150 286H166V500H150ZM290 286H306V500H290ZM150 296H306V322H150Z"
      />
      <path className="f-skin" d="M212 236H250V286H212Z" />
      <path className="shade bare" d="M213 252Q232 268 249 250V262Q232 276 213 262Z" />
      <path
        className="f-sage"
        d="M208 270Q232 296 256 270Q296 276 306 306L314 436H148L156 306Q168 276 208 270Z"
      />
      <path className="thin" d="M208 270L200 292L230 288L260 294L256 270M231 290V430" />
      <path className="thin" d="M254 330H286V362H254ZM254 340H286" />
      <circle className="f-trim thin" cx="231" cy="320" r="3" />
      <circle className="f-trim thin" cx="231" cy="356" r="3" />
      <g transform="rotate(8 232 210)">
        <path
          className="f-skin thin"
          d="M198 196Q186 192 190 208Q194 220 204 216ZM266 196Q278 192 274 208Q270 220 260 216Z"
        />
        <path className="f-skin" d="M200 172Q196 222 214 238Q232 252 250 238Q268 222 264 172Z" />
        <path className="f-ink thin" d="M199 178H206V200L200 204ZM265 178H258V200L264 204Z" />
        <path
          className="thin"
          d="M212 206Q218 211 224 206M240 206Q246 211 252 206M232 206L228 218H234M220 229Q232 237 244 229"
        />
        <path className="f-rust" d="M196 178Q192 132 232 132T268 178Z" />
        <path className="f-rust" d="M192 180Q232 160 272 180Q270 192 232 188Q194 192 192 180Z" />
        <path className="thin" d="M232 132V166" />
      </g>
      <path
        className="f-sage"
        d="M156 306Q140 340 142 398Q142 420 162 424L250 432V402L182 390L190 330Z"
      />
      <path className="seam" d="M180 392L176 340M206 398L214 422" />
      <path
        className="f-sage"
        d="M306 306Q328 340 330 384L356 404L342 432L306 416Q292 404 290 340Z"
      />
      <path className="seam" d="M300 350Q304 390 320 402" />
    </g>
  );
}

function SeatedOwner() {
  return (
    <g>
      <path
        className="f-oak-dark"
        d="M494 286H510V500H494ZM634 286H650V500H634ZM494 296H650V322H494Z"
      />
      <path
        className="f-ink"
        d="M528 178Q520 130 570 126Q622 130 616 180Q626 230 604 262H540Q518 230 528 178Z"
      />
      <path className="f-clay" d="M554 236H590V286H554Z" />
      <path className="shade bare" d="M555 250Q572 266 589 250V262Q572 274 555 260Z" />
      <path
        className="f-rust"
        d="M552 272Q572 288 592 272Q634 280 644 310L652 436H490L498 310Q510 280 552 272Z"
      />
      <path className="thin" d="M552 272Q572 300 592 272" />
      <path className="seam" d="M516 420H628" />
      <g transform="rotate(-8 572 210)">
        <path className="f-clay" d="M540 170Q536 222 554 238Q572 250 590 238Q608 222 604 170Z" />
        <path
          className="f-ink thin"
          d="M536 196Q532 142 572 142T608 196Q600 176 578 166Q556 176 536 196Z"
        />
        <path
          className="thin"
          d="M550 204Q556 209 562 204M582 204Q588 209 594 204M572 204L568 216H574M560 227Q572 235 584 227"
        />
      </g>
      <circle className="f-ink" cx="566" cy="118" r="20" />
      <path
        className="f-rust"
        d="M644 310Q664 350 662 402Q660 424 640 426L560 432V404L616 392L608 336Z"
      />
      <path
        className="f-rust"
        d="M498 310Q476 340 470 384L446 402L458 430L496 418Q512 400 512 344Z"
      />
      <path className="seam" d="M622 340L626 392M506 350Q500 390 484 404" />
    </g>
  );
}

function Table() {
  return (
    <g>
      <path className="shade bare" d="M130 580H700L730 562H150Z" />
      <path className="f-oak-dark" d="M136 470H166L160 574H144ZM634 470H664L656 574H640Z" />
      <path className="f-oak" d="M142 412H658L708 466H92Z" />
      <path
        className="seam"
        d="M150 424Q300 430 420 422M620 430Q660 436 680 448M120 452Q220 446 300 454M520 456Q600 448 690 458"
      />
      <path className="f-oak" d="M92 466H708V488H92Z" />
      <path className="shade bare" d="M94 478H706V487H94Z" />

      <path className="shade bare" d="M334 454H484L470 416H462Z" />
      <path className="f-trim" d="M346 414H458L474 452H328Z" />
      <path className="thin" d="M374 422H442M370 431H424M366 440H450" />
      <path className="f-tape bare" d="M358 419h8l-2 6h-8zM353 428h8l-2 6h-8zM348 437h8l-2 6h-8z" />

      <path
        className="f-skin"
        d="M342 402Q356 396 368 406L388 420Q394 428 384 429L366 424Q370 434 358 436Q340 438 330 426Z"
      />
      <path className="thin" d="M352 414L366 424M346 422L356 430" />
      <path
        className="f-clay"
        d="M460 400Q446 396 436 406L424 418Q420 427 430 426L442 422Q440 434 452 434Q466 434 472 424Z"
      />
      <path className="thin" d="M452 412L442 422M460 420L450 428" />
      <path className="f-skin" d="M248 404Q272 400 282 412Q286 430 270 434H246Z" />
      <path className="thin" d="M262 414H282M262 423H282" />

      <path className="f-butter" d="M520 392H560V432Q540 440 520 432Z" />
      <ellipse className="f-oak-dark thin" cx="540" cy="393" rx="20" ry="5" />
      <path d="M520 402Q506 402 508 413T520 422" />
      <path className="f-clay" d="M562 404Q548 402 546 412Q546 430 560 432H570V404Z" />
      <path className="thin" d="M547 414H560M548 423H560" />
      <path className="seam" d="M532 380Q528 370 534 362M546 380Q542 368 548 358" />
    </g>
  );
}

export default function LookStep() {
  return (
    <>
      <Room paint="f-butter" />
      <Window />
      <OpenShelf />
      <Plant x={736} y={532} scale={1.3} />
      <PendantLamp />
      <SeatedWorker />
      <SeatedOwner />
      <Table />
    </>
  );
}
