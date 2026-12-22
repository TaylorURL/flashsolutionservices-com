import Van from '../figures/Van';
import Worker from '../figures/Worker';
import FenceRun from './FenceRun';
import Skyline from './Skyline';
import Street from './Street';

/** The street along the bottom of the phone menu: the van at the curb and the worker waving beside it. */
export default function MenuStreet() {
  return (
    <div className="menu-street" aria-hidden="true">
      <svg className="house-art" viewBox="0 0 390 224" preserveAspectRatio="xMinYMax meet">
        <Skyline name="menu" />
        <path className="f-lawn" d="M-4000 146H5000V182H-4000Z" />
        <FenceRun name="menu" y={100} />
        <g transform="translate(0 176)">
          <Street name="menu" />
        </g>
        <Worker pose="wave" x={332} y={186} />
        <Van x={150} y={216} scale={0.86} ladder />
      </svg>
    </div>
  );
}
