import { useJobList } from '../../hooks/requests/useJobList';
import '../../styles/House.css';
import Bathroom from './Bathroom';
import Bedroom from './Bedroom';
import FaultTape from './FaultTape';
import Kitchen from './Kitchen';
import LivingRoom from './LivingRoom';
import Roof from './Roof';
import Yard from './Yard';

function Panel({ name, viewBox, drawing, children }) {
  return (
    <div className={`house-panel house-${name}`}>
      <svg className="house-art" viewBox={viewBox} aria-hidden="true">
        {drawing}
      </svg>
      {children}
    </div>
  );
}

const ROOM = '0 0 430 244';

/**
 * A house cut open to show eight faults, each under a strip of tape that puts its service on the list.
 * The rooms are separate panels, so a phone can stack them one above another at a readable size.
 */
export default function House() {
  const { isPicked } = useJobList();
  const gutter = isPicked('gutters');

  return (
    <div role="group" aria-label="A house with eight things to fix" className="house-scene">
      <div className="house-lawn" />
      <Panel name="bedroom" viewBox={ROOM} drawing={<Bedroom fixed={isPicked('assembly')} />}>
        <FaultTape slug="assembly" x={112} y={124} repair={[196, 122]} tilt={-3} />
      </Panel>
      <Panel name="bathroom" viewBox={ROOM} drawing={<Bathroom fixed={isPicked('caulk')} />}>
        <FaultTape slug="caulk" x={40} y={80} repair={[156, 110]} tilt={2} />
      </Panel>
      <Panel
        name="kitchen"
        viewBox={ROOM}
        drawing={<Kitchen cabinetFixed={isPicked('cabinets')} doorFixed={isPicked('doors')} />}
      >
        <FaultTape slug="cabinets" x={16} y={168} roomyY={16} repair={[128, 90]} tilt={-2} />
        <FaultTape slug="doors" x={14} y={22} repair={[398, 116]} tilt={3} fromRight />
      </Panel>
      <Panel
        name="living-room"
        viewBox={ROOM}
        drawing={<LivingRoom wallFixed={isPicked('walls')} screenFixed={isPicked('mounting')} />}
      >
        <FaultTape slug="walls" x={28} y={30} repair={[107, 81]} tilt={-3} />
        <FaultTape
          slug="mounting"
          x={14}
          y={112}
          roomyY={42}
          repair={[284, 110]}
          tilt={2}
          fromRight
        />
      </Panel>
      <div className="house-panel house-roof">
        <svg className="house-art house-roof-wide" viewBox="0 0 908 150" aria-hidden="true">
          <Roof
            name="wide"
            width={908}
            overhang={30}
            hip={84}
            chimney={210}
            dormer={600}
            joint={330}
            drop={654}
            fixed={gutter}
          />
        </svg>
        <svg className="house-art house-roof-tall" viewBox="0 0 466 150" aria-hidden="true">
          <Roof
            name="tall"
            width={466}
            overhang={18}
            hip={62}
            chimney={96}
            dormer={300}
            joint={190}
            drop={1142}
            fixed={gutter}
          />
        </svg>
        <FaultTape slug="gutters" x={40} y={98} repair={[120, 138]} tilt={-2} />
      </div>
      <Panel name="yard" viewBox="0 0 500 204" drawing={<Yard fixed={isPicked('fences')} />}>
        <FaultTape slug="fences" x={246} y={50} repair={[305, 72]} tilt={-3} />
      </Panel>
    </div>
  );
}
