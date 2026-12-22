import { Sideboard } from './Furnishings';
import Room from './Room';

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
      <path className="shade bare" d="M268 274L560 258L562 306L270 322Z" />
      <path className="f-tape" d="M264 268L270 276L262 284L269 293L261 301L268 314L560 298V250Z" />
      <path className="seam-light" d="M276 276L540 261M276 290L540 275M276 304L540 289" />
    </g>
  );
}

/** A right hand seen from the back, its fingers flat on the tape. */
function Hand() {
  const fingers = [
    [446, 226, 128, 3],
    [424, 254, 150, -1],
    [430, 283, 146, -4],
    [456, 311, 122, -8],
  ];
  return (
    <g>
      <path className="shade bare" d="M440 262L604 236L812 350V470L640 372L470 340Z" />
      <path
        className="f-skin"
        d="M566 316Q534 352 514 382Q502 402 518 410Q532 414 548 396L616 344Z"
      />
      <path className="thin" d="M514 390Q520 382 530 388" />
      {fingers.map(([x, y, length, turn]) => (
        <g key={y} transform={`rotate(${turn} ${x + length} ${y})`}>
          <rect className="f-skin" x={x} y={y - 14} width={length} height="28" rx="14" />
          <path
            className="f-clay thin"
            d={`M${x + 4} ${y - 7}H${x + 16}Q${x + 21} ${y} ${x + 16} ${y + 7}H${x + 4}Q${x} ${y} ${x + 4} ${y - 7}Z`}
          />
          <path className="thin" d={`M${x + 62} ${y - 6}q4 6 0 12`} />
        </g>
      ))}
      <path
        className="f-skin"
        d="M560 212Q590 206 622 222L704 262L664 368L606 352Q574 344 562 324Q576 312 566 298Q576 284 564 270Q574 254 562 240Q570 226 560 212Z"
      />
      <path className="f-skin bare" d="M552 215H580V320H556Z" />
      <path
        className="thin"
        d="M590 236Q598 238 602 244M588 264Q598 266 602 272M590 292Q600 294 604 300"
      />
      <path
        className="f-butter"
        d="M684 236L720 248L812 296V480L716 428L650 390Q654 300 684 236Z"
      />
      <path
        className="f-butter"
        d="M680 226Q696 222 710 232Q676 310 672 402Q656 404 644 392Q646 296 680 226Z"
      />
      <path
        className="seam"
        d="M690 240Q664 310 660 390M730 280Q770 310 806 320M716 372Q760 404 806 424"
      />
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
      <Hand />
    </>
  );
}
