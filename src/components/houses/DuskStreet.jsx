import Cat from '../figures/Cat';
import Van from '../figures/Van';
import Lantern from './Lantern';
import Skyline from './Skyline';
import Street from './Street';

const FENCE_TOP = 172;

function LitWindow({ x, y, width, height }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path className="f-trim" d={`M-6 -6H${width + 6}V${height + 6}H-6Z`} />
      <path className="f-lamp" d={`M0 0H${width}V${height}H0Z`} />
      <path
        className="glow bare"
        d={`M1 1H${width * 0.3}Q${width * 0.24} ${height * 0.6} 1 ${height * 0.8}Z`}
      />
      <path
        className="glow bare"
        d={`M${width - 1} 1H${width * 0.7}Q${width * 0.76} ${height * 0.6} ${width - 1} ${height * 0.8}Z`}
      />
      <path className="thin" d={`M${width / 2} 0V${height}`} />
      <path className="f-trim" d={`M-10 ${height + 5}H${width + 10}V${height + 11}H-10Z`} />
    </g>
  );
}

/** A neighbor's front, 320 units wide, standing on y 226. */
function NearHouse({ children }) {
  return (
    <>
      <path className="f-brick" d="M226 2H256V70H226Z" />
      <path className="f-linen" d="M14 84H306V226H14Z" />
      <path
        className="seam"
        d="M14 98H306M14 112H306M14 126H306M14 140H306M14 154H306M14 168H306M14 182H306"
      />
      <path className="f-slate-dark" d="M-6 88L52 18H268L326 88Z" />
      <path className="seam-light" d="M40 34H280M28 50H292M14 66H306" />
      <path className="f-trim" d="M-8 86H328V94H-8Z" />
      {children}
    </>
  );
}

function FenceRun() {
  return (
    <>
      <defs>
        <pattern
          id="pickets-dusk"
          width="22"
          height="70"
          patternUnits="userSpaceOnUse"
          y={FENCE_TOP}
        >
          <path className="f-trim" d="M-1 16H23V23H-1ZM-1 46H23V53H-1Z" />
          <path className="f-trim" d="M4 64V12L11 4L18 12V64Z" />
        </pattern>
      </defs>
      <rect
        className="bare"
        fill="url(#pickets-dusk)"
        x="-3960"
        y={FENCE_TOP}
        width="8800"
        height="68"
      />
    </>
  );
}

/**
 * The street at dusk: lit windows, the cat on a fence post and the van driving off.
 * The near house keeps to the left edge and the van to the right, so any width shows both.
 */
export default function DuskStreet() {
  return (
    <div className="dusk" aria-hidden="true">
      <svg className="house-art dusk-street" viewBox="0 0 330 340">
        <g transform="translate(0 -4) scale(1.3)">
          <Skyline name="dusk" />
        </g>
        <path className="f-lawn" d="M-4000 190H5000V250H-4000Z" />
        <g transform="translate(24 0)">
          <NearHouse>
            <LitWindow x={42} y={106} width={76} height={62} />
            <LitWindow x={226} y={106} width={54} height={62} />
            <path className="f-rust" d="M150 110H198V226H150Z" />
            <path className="thin" d="M157 118H171V148H157ZM177 118H191V148H177Z" />
            <Lantern x={212} y={140} lit />
          </NearHouse>
        </g>
        <FenceRun />
        <path className="f-trim" d="M91 238V160H105V238ZM87 152H109V160H87Z" />
        <Cat pose="sit" x={99} y={152} />
        <g transform="translate(0 250)">
          <Street />
        </g>
      </svg>
      <svg className="house-art dusk-van" viewBox="0 0 330 340">
        <path className="beam bare" d="M296 232L520 206V306L296 250Z" />
        <Van x={150} y={296} ladder />
        <path className="puff" d="M-14 284H-44M-8 270H-30" />
      </svg>
    </div>
  );
}
