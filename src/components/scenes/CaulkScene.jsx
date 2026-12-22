import { CurtainWindow, PlainDoor } from './Furnishings';
import { CaulkGun } from '../tools/Tools';

const SEAM = 326;

const ROWS = [-4, 62, 128, 194, 260];

const GROUT =
  ROWS.map((y) => `M-800 ${y}H1600`).join('') +
  ROWS.map((y, row) =>
    Array.from({ length: 22 }, (_, index) => `M${(index - 7) * 110 + (row % 2) * 55} ${y}v66`).join(
      ''
    )
  ).join('');

function CleanBead() {
  return (
    <g>
      <path className="f-trim" d={`M-52 ${SEAM - 12}H850V${SEAM + 12}H-52Z`} />
      <path className="seam" d={`M-46 ${SEAM + 5}H846`} />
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
      <path className="f-cavity" d={`M-52 ${SEAM - 12}H850V${SEAM + 12}H-52Z`} />
      <path
        className="f-trim"
        d={`M-52 ${SEAM - 12}H128L140 ${SEAM - 2}L132 ${SEAM + 12}H-52ZM186 ${SEAM - 12}H232L226 ${SEAM}L238 ${SEAM + 12}H176L182 ${SEAM}ZM668 ${SEAM - 12}H850V${SEAM + 12}H676L664 ${SEAM + 2}Z`}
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
      <path className="f-tile" d={`M-52 ${SEAM}H850V372H-52Z`} />
      <path className="f-basin" d="M40 372H760L742 436H58Z" />
      <path className="shade bare" d="M40 372H760L757 384H43Z" />
      <path className="seam" d="M90 408Q300 418 520 406" />
      <path className="f-steel thin" d="M108 392h26v26h-26Z" />
      <path className="f-tile" d="M-52 372H40L58 436H-52ZM850 372H760L742 436H850Z" />
      <path className="bare f-tile" d="M-50 374H34L52 440H-50ZM848 374H766L748 440H848Z" />
      <path className="f-tile" d="M-52 470H850V562H-52Z" />
      <path className="shade bare" d="M-52 470H850V482H-52Z" />
      <path className="thin" d="M40 498H380V544H40ZM420 498H760V544H420Z" />
      <path className="f-trim" d="M-52 434H850V470H-52Z" />
      <path className="seam" d="M-46 442H846" />
    </g>
  );
}

/** The lower wall and tiled floor that show past both ends of the tub. */
function BathFloor() {
  const joints = Array.from({ length: 21 }, (_, index) => {
    const back = (index - 10) * 90;
    return `M${400 + back} 520L${(400 + back * 1.35).toFixed(0)} 600`;
  }).join('');
  return (
    <g>
      <path className="f-tile bare" d="M-800 330H1600V520H-800Z" />
      <path className="thin" d="M-800 330H1600M-800 342H1600" />
      <path className="f-check bare" d="M-800 520H1600V600H-800Z" />
      <path className="seam" d={`M-800 544H1600M-800 576H1600${joints}`} />
      <path className="f-trim" d="M-806 484H1606V520H-806Z" />
    </g>
  );
}

function EndWalls() {
  return (
    <g>
      <path className="f-trim" d="M-78 -6H-50V564H-78ZM848 -6H876V564H848Z" />
      <path className="shade bare" d="M-60 0H-52V562H-60ZM866 0H874V562H866Z" />
    </g>
  );
}

function TowelsAndBasket() {
  return (
    <g>
      <path className="f-steel thin" d="M-232 152H-104V160H-232Z" />
      <path className="f-rust" d="M-222 148H-172V318H-222Z" />
      <path className="f-butter" d="M-162 148H-114V282H-162Z" />
      <path
        className="seam"
        d="M-222 292H-172M-222 300H-172M-162 258H-114M-162 266H-114M-198 160V286"
      />
      <path className="shade bare" d="M-222 556H-92L-72 544H-206Z" />
      <path
        className="f-linen"
        d="M-212 436Q-204 410 -176 420Q-150 402 -128 422Q-108 420 -106 438Z"
      />
      <path className="f-oak" d="M-222 436H-98L-110 556H-210Z" />
      <path
        className="seam"
        d="M-219 460H-101M-217 484H-103M-214 508H-106M-212 532H-108M-190 438L-184 554M-160 438V554M-130 438L-136 554"
      />
    </g>
  );
}

function Vanity() {
  return (
    <g>
      <circle className="f-oak-dark" cx="990" cy="176" r="82" />
      <circle className="f-sky" cx="990" cy="176" r="69" />
      <path className="glow bare" d="M962 114L1010 110L936 220L924 196Z" />
      <path className="shade bare" d="M906 552H1090L1108 540H920Z" />
      <path className="f-trim" d="M906 366H1076V548H906Z" />
      <path className="thin" d="M922 384H986V530H922ZM996 384H1060V530H996Z" />
      <path className="f-steel thin" d="M972 430H980V466H972ZM1002 430H1010V466H1002Z" />
      <path className="f-basin" d="M896 346H1086V368H896Z" />
      <path
        className="f-steel"
        d="M984 346V310Q984 294 1000 294T1016 310V318H1006V312Q1006 304 1000 304T994 312V346Z"
      />
      <path className="f-lamp thin" d="M1040 312H1064V346H1040Z" />
      <path className="f-ink thin" d="M1048 298H1056V312H1048Z" />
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

export default function CaulkScene({ fixed, wide }) {
  return (
    <>
      <path className="f-mint bare" d="M-800 0H1600V330H-800Z" />
      <path className="f-tile bare" d="M-800 194H1600V260H-800Z" />
      <path className="grout" d={GROUT} />
      <path className="glow bare" d="M330 0H520L380 318H190Z" opacity="0.7" />
      <BathFloor />
      {wide && (
        <>
          <PlainDoor x={-370} floor={520} paint="f-trim" />
          <TowelsAndBasket />
          <Vanity />
          <CurtainWindow x={1220} y={66} />
        </>
      )}
      <Taps />
      <Niche />
      <Tub />
      {fixed ? <CleanBead /> : <PeelingBead />}
      <EndWalls />
      <Duck />
      <path
        className="f-rust"
        d="M724 -6H838Q826 260 842 556Q830 574 812 564T776 564T744 566Q730 570 728 556Q742 260 724 -6Z"
      />
      <path
        className="seam"
        d="M744 0Q756 260 746 560M766 0Q772 280 768 560M790 0Q794 280 792 562M814 0Q808 280 818 560"
      />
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
