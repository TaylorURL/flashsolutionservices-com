import '../../styles/House.css';
import '../../styles/Scenes.css';
import DoorScene from './DoorScene';
import Room from './Room';
import WallScene from './WallScene';

const SCENES = {
  walls: {
    Drawing: WallScene,
    broken: 'A living room wall with a hole through the drywall and dust on the floor',
    repaired: 'The same wall smooth and painted, with a picture hung on it',
  },
  doors: {
    Drawing: DoorScene,
    broken: 'A door stuck part open, scraping its frame and the floor',
    repaired: 'The same door shut flush, with a new knob',
  },
  mounting: { broken: 'A television waiting on the floor', repaired: 'A television on the wall' },
  cabinets: { broken: 'A cabinet door hanging crooked', repaired: 'Cabinet doors in a line' },
  caulk: { broken: 'A tub with peeling caulk', repaired: 'A tub with a clean line of caulk' },
  assembly: { broken: 'A bed still in its box', repaired: 'A bed put together and made' },
  gutters: { broken: 'A gutter hanging loose', repaired: 'A gutter back in line' },
  fences: { broken: 'A gate that drags', repaired: 'A gate that latches' },
};

function EmptyRoom() {
  return <Room paint="f-clay" />;
}

/**
 * One repair seen close up, before or after. It fills its box at any shape, keeping the middle in view.
 * `decorative` hides it from screen readers where the words beside it already say the same.
 */
export default function ServiceScene({
  slug,
  fixed = false,
  decorative = false,
  className = 'h-full w-full',
}) {
  const { Drawing = EmptyRoom, broken, repaired } = SCENES[slug];
  const spoken = decorative
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-label': fixed ? repaired : broken };
  return (
    <div className={`scene-frame ${className}`}>
      <svg
        className="house-art scene-art"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
        {...spoken}
      >
        <Drawing fixed={fixed} />
      </svg>
    </div>
  );
}
