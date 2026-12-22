import '../../styles/House.css';
import '../../styles/Scenes.css';
import FixStep from './FixStep';
import ListStep from './ListStep';
import LookStep from './LookStep';

const STEPS = {
  list: {
    Drawing: ListStep,
    label: 'Someone pressing blue tape on a wall beside a crack, a list on the table next to them',
  },
  look: { Drawing: LookStep, label: 'Two people at a kitchen table, going over a list' },
  fix: {
    Drawing: FixStep,
    label: 'A finished room with a picture on the wall and a toolbox by the open door',
  },
};

/**
 * One step of a job: `list`, `look` or `fix`. The floors meet at one height, so the three can stand side by side.
 */
export default function StepScene({ step, className = 'h-full w-full' }) {
  const { Drawing, label } = STEPS[step];
  return (
    <div className={`scene-frame ${className}`}>
      <svg
        className="house-art scene-art"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={label}
      >
        <Drawing />
      </svg>
    </div>
  );
}
