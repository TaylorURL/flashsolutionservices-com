import { Bookcase, CurtainWindow, Plant, PlainDoor } from './Furnishings';
import Room from './Room';
import { Drill, Level } from '../tools/Tools';

function Bracket() {
  return (
    <g>
      <path className="shade bare" d="M346 146H470V256H346Z" />
      <path className="f-slate-dark" d="M336 136H464V160H336ZM336 222H464V246H336Z" />
      <path className="f-steel" d="M354 122H376V260H354ZM424 122H446V260H424Z" />
      <path className="thin" d="M365 140V170M365 210V244M435 140V170M435 210V244" />
      <circle className="f-ink bare" cx="345" cy="148" r="3.4" />
      <circle className="f-ink bare" cx="400" cy="148" r="3.4" />
      <circle className="f-ink bare" cx="455" cy="148" r="3.4" />
      <circle className="f-ink bare" cx="345" cy="234" r="3.4" />
      <circle className="f-ink bare" cx="455" cy="234" r="3.4" />
    </g>
  );
}

function Television() {
  return (
    <g>
      <rect className="f-ink" x="-190" y="-226" width="380" height="226" rx="7" />
      <rect className="f-screen bare" x="-179" y="-215" width="358" height="200" />
      <path className="sheen bare" d="M-96 -215H-10L-94 -15H-179V-20Z" />
      <path className="sheen bare" d="M14 -215H44L-40 -15H-70Z" />
      <circle className="f-rust bare" cx="172" cy="-7" r="3" />
    </g>
  );
}

function MediaUnit() {
  return (
    <g>
      <path className="shade bare" d="M150 520H650L676 508H170Z" />
      <path className="f-oak-dark" d="M178 484H194L190 522H182ZM606 484H622L618 522H610Z" />
      <path className="f-oak" d="M160 384H640V486H160Z" />
      <path className="thin" d="M174 398H312V474H174ZM488 398H626V474H488Z" />
      <path className="f-cavity thin" d="M326 398H474V474H326Z" />
      <path className="f-oak-dark thin" d="M326 434H474V440H326Z" />
      <path className="f-slate thin" d="M346 412H440V434H346Z" />
      <circle className="f-lamp bare" cx="430" cy="423" r="3" />
      <path className="f-rust thin" d="M340 450H352V474H340Z" />
      <path className="f-butter thin" d="M352 446H366V474H352Z" />
      <path className="f-sky thin" d="M366 452H376V474H366Z" />
      <path
        className="seam"
        d="M174 420Q240 430 312 418M174 452Q250 444 312 456M488 424Q560 414 626 426M488 456H626"
      />
      <path d="M298 428V444M502 428V444" />
      <path className="f-oak" d="M150 370H650V386H150Z" />
    </g>
  );
}

function FloorLamp() {
  return (
    <g>
      <ellipse className="shade bare" cx="88" cy="532" rx="58" ry="9" />
      <path className="f-slate-dark" d="M82 196H90V524H82Z" />
      <path className="f-slate-dark" d="M46 528Q48 514 86 514T126 528Z" />
      <path className="f-butter" d="M22 204L44 96H128L150 204Z" />
      <path className="light bare" d="M27 200L46 99H126L145 200Z" />
      <path className="seam" d="M62 104L48 196M86 104V196M110 104L124 196" />
    </g>
  );
}

function BookShelf() {
  return (
    <g>
      <path className="shade bare" d="M668 226H806V240H668Z" />
      <path className="f-rust thin" d="M678 146H694V210H678Z" />
      <path className="f-butter thin" d="M694 156H708V210H694Z" />
      <path className="f-sky thin" d="M708 140H726V210H708Z" />
      <path className="f-clay thin" d="M728 160L742 155L760 206L746 210Z" />
      <path className="thin" d="M682 156V200M712 150V200" />
      <path className="f-oak" d="M656 210H796V226H656Z" />
      <path className="f-oak-dark thin" d="M676 226H690V246ZM776 226H790V246Z" />
    </g>
  );
}

function LooseCables() {
  return (
    <g>
      <path
        className="cable"
        d="M560 508Q612 492 632 520T588 558Q548 562 562 534T640 532Q690 540 676 562T610 578"
      />
      <path className="cable" d="M548 480Q590 470 600 500T560 546Q520 572 584 580" />
      <path className="f-slate-dark thin" d="M590 571L610 573V584L590 582Z" />
      <path className="f-slate-dark thin" d="M582 575H600V587H582Z" />
      <path className="f-steel thin" d="M600 578h7v6h-7Z" />
      <path className="f-linen" d="M40 556L122 548L136 578L46 588Z" />
      <path className="seam" d="M54 563L112 557M58 573L98 569" />
      <path
        className="f-steel thin"
        d="M432 580L446 576L448 581L434 585ZM466 572L478 566L481 571L469 577Z"
      />
    </g>
  );
}

export default function MountingScene({ fixed, wide }) {
  return (
    <>
      <Room paint="f-sage" />
      {wide && (
        <>
          <CurtainWindow x={-370} y={66} />
          <Bookcase x={-110} y={512} />
          <CurtainWindow x={952} y={66} />
          <PlainDoor x={1200} />
        </>
      )}
      <FloorLamp />
      <BookShelf />
      <Plant x={724} y={546} scale={1.5} />
      {fixed ? (
        <>
          <path className="f-trim thin" d="M392 300H408V372H392Z" />
          <MediaUnit />
          <path className="shade bare" d="M222 98H604V320H222Z" />
          <path className="f-steel thin" d="M296 300H316V314H296ZM484 300H504V314H484Z" />
          <g transform="translate(400 306)">
            <Television />
          </g>
          <Level x={400} y={79} />
          <Drill x={300} y={562} />
          <path
            className="f-steel thin"
            d="M402 562L416 558L418 563L404 567ZM432 570L444 564L447 569L435 575Z"
          />
          <path className="f-slate-dark thin" d="M540 362H596V370H540Z" />
        </>
      ) : (
        <>
          <MediaUnit />
          <Bracket />
          <path className="shade bare" d="M196 560L600 548L640 530H230Z" />
          <g transform="translate(384 556) rotate(-7)">
            <Television />
          </g>
          <LooseCables />
        </>
      )}
    </>
  );
}
