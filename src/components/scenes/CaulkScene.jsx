import { CaulkGun } from '../tools/Tools';

const SEAM = 326;

const ROWS = [-4, 62, 128, 194, 260];

const GROUT =
  ROWS.map((y) => `M0 ${y}H800`).join('') +
  ROWS.map((y, row) =>
    Array.from({ length: 8 }, (_, index) => `M${index * 110 + (row % 2) * 55} ${y}v66`).join('')
  ).join('');

function CleanBead() {
  return (
    <g>
      <path className="f-trim" d={`M-6 ${SEAM - 12}H806V${SEAM + 12}H-6Z`} />
      <path className="seam" d={`M0 ${SEAM + 5}H800`} />
    </g>
  );
}

function PeelingBead() {
  return (
    <g>
      <path
        className="f-sage bare"
        opacity="0.55"
        d="M196 318Q200 296 224 302Q236 284 262 298Q282 290 288 318ZM408 318Q420 292 444 300Q470 286 482 306Q500 304 506 318ZM600 318Q612 300 634 308Q648 302 656 318Z"
      />
      <path
        className="f-ink bare"
        d="M222 300h5v5h-5zM244 306h6v6h-6zM264 300h4v4h-4zM430 304h6v6h-6zM452 298h4v4h-4zM468 308h6v6h-6zM622 308h5v5h-5z"
      />
      <path className="f-cavity" d={`M-6 ${SEAM - 12}H806V${SEAM + 12}H-6Z`} />
      <path
        className="f-trim"
        d={`M-6 ${SEAM - 12}H128L140 ${SEAM - 2}L132 ${SEAM + 12}H-6ZM186 ${SEAM - 12}H232L226 ${SEAM}L238 ${SEAM + 12}H176L182 ${SEAM}ZM668 ${SEAM - 12}H806V${SEAM + 12}H676L664 ${SEAM + 2}Z`}
      />
      <path
        className="f-trim"
        d="M296 317H344Q392 316 404 280Q412 246 384 240Q360 238 358 260Q360 272 372 268Q374 256 382 258Q390 262 384 280Q374 300 344 300L300 304Q286 312 296 317Z"
      />
      <path className="seam" d="M306 310H346Q384 308 394 278Q400 254 382 249" />
      <path
        className="f-trim"
        d="M640 335H560Q520 334 512 366Q508 396 534 398Q552 396 548 380L538 378Q534 386 528 380Q526 356 562 354H634Q648 344 640 335Z"
      />
      <path className="seam" d="M630 345H560Q522 346 520 374" />
      <path
        className="crack"
        d="M440 194L452 216L444 236L458 260M452 216L468 224M55 260L70 282L62 300"
      />
    </g>
  );
}

function Tub() {
  return (
    <g>
      <path className="f-tile" d={`M-6 ${SEAM}H806V372H-6Z`} />
      <path className="f-basin" d="M40 372H760L742 436H58Z" />
      <path className="shade bare" d="M40 372H760L757 384H43Z" />
      <path className="seam" d="M90 408Q300 418 520 406" />
      <path className="f-steel thin" d="M108 392h26v26h-26Z" />
      <path className="f-tile" d="M-6 372H40L58 436H-6ZM806 372H760L742 436H806Z" />
      <path className="bare f-tile" d="M-6 374H34L52 440H-6ZM806 374H766L748 440H806Z" />
      <path className="f-check bare" d="M0 560H800V600H0Z" />
      <path className="f-tile" d="M-6 470H806V562H-6Z" />
      <path className="shade bare" d="M-6 470H806V482H-6Z" />
      <path className="thin" d="M40 498H380V544H40ZM420 498H760V544H420Z" />
      <path
        className="seam"
        d="M0 584H800M60 562L40 600M180 562L168 600M300 562L296 600M420 562L424 600M540 562L552 600M660 562L680 600"
      />
      <path className="f-trim" d="M-6 434H806V470H-6Z" />
      <path className="seam" d="M0 442H800" />
    </g>
  );
}

function Taps() {
  return (
    <g>
      <circle className="f-steel" cx="122" cy="120" r="34" />
      <circle className="f-steel thin" cx="122" cy="120" r="22" />
      <path className="f-steel" d="M116 118L150 82L160 92L128 128Z" />
      <path
        className="f-steel"
        d="M82 206H100V212H154Q180 212 180 238V252H158V244Q158 236 148 236H100V244H82Z"
      />
      <path className="seam-light" d="M106 218H152" />
    </g>
  );
}

function Niche() {
  return (
    <g>
      <path className="f-tile" d="M548 78H706V232H548Z" />
      <path className="shade bare" d="M548 78H706V92H562V232H548Z" />
      <path className="f-rust" d="M578 146H616V230H578Z" />
      <path className="f-trim thin" d="M578 168H616V204H578ZM588 130H606V146H588Z" />
      <path className="f-lamp" d="M630 124Q630 116 638 116H658Q666 116 666 124V230H630Z" />
      <path className="f-ink thin" d="M640 100H656V116H640Z" />
      <path className="thin" d="M638 150H658M638 160H654" />
      <path className="f-trim" d="M670 212H700Q704 230 698 230H674Q668 230 670 212Z" />
      <path className="f-trim" d="M538 230H716V244H538Z" />
    </g>
  );
}

function Duck() {
  return (
    <g>
      <path
        className="f-lamp"
        d="M610 432Q590 432 592 410Q604 416 622 408Q610 384 630 374Q654 368 660 388L674 394L661 402Q664 432 640 434Z"
      />
      <path className="f-rust thin" d="M660 388L676 393L661 402Z" />
      <circle className="f-ink bare" cx="646" cy="386" r="3" />
      <path className="thin" d="M614 418Q628 426 640 414" />
    </g>
  );
}

export default function CaulkScene({ fixed }) {
  return (
    <>
      <path className="f-mint bare" d="M0 0H800V330H0Z" />
      <path className="f-tile bare" d="M0 194H800V260H0Z" />
      <path className="grout" d={GROUT} />
      <path className="glow bare" d="M330 0H520L380 318H190Z" opacity="0.7" />
      <Taps />
      <Niche />
      <Tub />
      {fixed ? <CleanBead /> : <PeelingBead />}
      <Duck />
      <path
        className="f-rust"
        d="M724 -6H806V566Q790 574 776 564T744 566Q730 570 728 556Q742 260 724 -6Z"
      />
      <path className="seam" d="M744 0Q756 260 746 560M766 0Q772 280 768 560M786 0V564" />
      {fixed && (
        <>
          <CaulkGun x={300} y={446} />
          <path
            className="f-butter"
            d="M470 452L540 436L566 466Q520 480 480 500Q462 480 470 452Z"
          />
          <path className="seam" d="M480 462L542 446M486 480L552 462" />
        </>
      )}
    </>
  );
}
