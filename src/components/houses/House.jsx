import { services } from '../../constants/services/ServiceConstants';
import { useJobList } from '../../hooks/requests/useJobList';
import '../../styles/House.css';
import Van from '../figures/Van';
import Worker from '../figures/Worker';
import Bathroom from './Bathroom';
import Bedroom from './Bedroom';
import FaultTape from './FaultTape';
import Kitchen from './Kitchen';
import Lantern from './Lantern';
import LivingRoom from './LivingRoom';
import Roof from './Roof';
import Skyline from './Skyline';
import Street from './Street';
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

function Backdrop({ name, viewBox, children }) {
  return (
    <svg className={`house-art house-${name}`} viewBox={viewBox} aria-hidden="true">
      {children}
    </svg>
  );
}

const CLOUD = 'M10 40Q0 40 0 31T12 22Q14 8 30 9Q40 -4 56 4Q70 4 72 17Q90 14 92 28Q94 40 82 40Z';

const ROOM = '0 0 430 244';

/**
 * A house cut open to show eight faults, each under a strip of tape that puts its service on the list.
 * The rooms are separate panels, so a phone can stack them one above another at a readable size.
 */
export default function House() {
  const { isPicked, picked } = useJobList();
  const finished = picked.length === services.length;
  const gutter = isPicked('gutters');

  return (
    <div role="group" aria-label="A house with eight things to fix" className="house-scene">
      {['first', 'second', 'third'].map((name) => (
        <Backdrop key={name} name={`cloud house-cloud-${name}`} viewBox="0 0 94 42">
          <path className="cloud" d={CLOUD} />
        </Backdrop>
      ))}
      <Backdrop name="skyline" viewBox="0 0 480 150">
        <Skyline name="day" />
      </Backdrop>
      <div className="house-lawn" />
      <Backdrop name="lantern" viewBox="0 0 24 50">
        <path d="M0 38H12" strokeWidth="4" />
        <Lantern x={13} y={38} lit={finished} />
      </Backdrop>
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
      <Panel
        name="yard"
        viewBox="0 0 500 204"
        drawing={<Yard fixed={isPicked('fences')} finished={finished} climbing={!gutter} />}
      >
        <FaultTape slug="fences" x={246} y={50} repair={[305, 72]} tilt={-3} />
      </Panel>
      {!gutter && (
        <Backdrop name="climber" viewBox="0 0 150 524">
          <Worker pose="ladder" climb={396} y={524} />
        </Backdrop>
      )}
      <Backdrop name="street" viewBox="0 0 480 78">
        <Street name="day" />
      </Backdrop>
      <Backdrop name="van" viewBox="-150 -142 300 150">
        <Van />
      </Backdrop>
    </div>
  );
}
