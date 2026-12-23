import Lion from '../figures/Lion';
import Worker from '../figures/Worker';
import { Picture, Sideboard } from './Furnishings';
import Room from './Room';
import { Toolbox } from '../tools/Tools';

const FLOOR = 486;

function OpenDoorway() {
  return (
    <g>
      <path className="f-sky bare" d={`M604 80H760V${FLOOR}H604Z`} />
      <path className="f-trim bare" d="M640 156Q644 134 668 138Q684 118 706 132Q732 132 730 156Z" />
      <path
        className="f-leaf thin"
        d="M604 372Q612 326 644 332Q668 300 700 326Q742 312 760 350V410H604Z"
      />
      <path className="f-lawn bare" d={`M604 404H760V${FLOOR}H604Z`} />
      <path className="f-stone thin" d={`M664 404H692L728 ${FLOOR}H632Z`} />
      <path
        className="f-trim thin"
        d="M604 366H760V376H604ZM612 346h16v58h-16zM640 346h16v58h-16zM708 346h16v58h-16zM736 346h16v58h-16z"
      />
      <path className="light bare" d={`M604 ${FLOOR}H760L720 600H480Z`} />
      <path className="f-rust" d={`M760 80L812 58V520L760 ${FLOOR}Z`} />
      <path className="thin" d="M772 112L800 104V250L772 252ZM772 300L800 304V470L772 452Z" />
      <path className="f-trim" d={`M574 ${FLOOR}V50H790V80H604V${FLOOR}Z`} />
      <path className="thin" d={`M584 ${FLOOR}V60H784`} />
      <path className="f-trim" d="M566 36H798V52H566Z" />
      <path className="f-oak-dark thin" d={`M604 ${FLOOR - 4}H760V${FLOOR + 4}H604Z`} />
    </g>
  );
}

export default function FixStep() {
  return (
    <>
      <Room paint="f-fern" />
      <OpenDoorway />
      <Picture x={204} y={124} />
      <path className="f-butter" d="M190 536H486L516 588H160Z" />
      <path className="seam" d="M202 544H476L496 580H182ZM196 554H482M180 570H500" />
      <Sideboard />
      <g className="scene-figure">
        <Lion pose="sleep" x={318} y={570} scale={3} />
        <Worker pose="wave" x={530} y={548} scale={3.4} flip />
      </g>
      <Toolbox x={668} y={562} />
    </>
  );
}
