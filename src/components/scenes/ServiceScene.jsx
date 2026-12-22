import '../../styles/House.css';
import '../../styles/Scenes.css';
import AssemblyScene from './AssemblyScene';
import CabinetScene from './CabinetScene';
import CaulkScene from './CaulkScene';
import DoorScene from './DoorScene';
import FenceScene from './FenceScene';
import GutterScene from './GutterScene';
import MountingScene from './MountingScene';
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
  mounting: {
    Drawing: MountingScene,
    broken: 'A television leaning on the floor in a tangle of cables, under an empty wall bracket',
    repaired: 'The same television level on the wall, with a level resting on top',
  },
  cabinets: {
    Drawing: CabinetScene,
    broken: 'A kitchen cabinet door hanging crooked from one hinge',
    repaired: 'The same cabinets with all three doors in a straight line',
  },
  caulk: {
    Drawing: CaulkScene,
    broken: 'A dark gap and peeling caulk where a tub meets the tile',
    repaired: 'The same tub sealed with a clean white line of caulk',
  },
  assembly: {
    Drawing: AssemblyScene,
    broken:
      'A bed still in its open box, with slats, a bag of screws and the headboard leaning on the wall',
    repaired: 'The same bed put together and made',
  },
  gutters: {
    Drawing: GutterScene,
    broken: 'A gutter hanging down at one end with water running down the side of the house',
    repaired: 'The same gutter straight along the roof, its downspout strapped to the wall',
  },
  fences: {
    Drawing: FenceScene,
    broken: 'A leaning fence post with its gate dragging a groove in the grass',
    repaired: 'The same post standing straight and the gate latched shut',
  },
};

const CROPS = { start: 'xMinYMid slice', center: 'xMidYMid slice', end: 'xMaxYMid slice' };

/**
 * One repair seen close up, before or after. It fills its box at any shape.
 * `wide` always shows the full height, and more of the room or yard appears as the box gets wider than 4 to 3.
 * `focus` is the side kept in view when the box is narrower than that: `start`, `center` or `end`.
 * `decorative` hides it from screen readers where the words beside it already say the same.
 */
export default function ServiceScene({
  slug,
  fixed = false,
  wide = false,
  focus = 'center',
  decorative = false,
  className = 'h-full w-full',
}) {
  const { Drawing, broken, repaired } = SCENES[slug];
  const spoken = decorative
    ? { 'aria-hidden': true }
    : { role: 'img', 'aria-label': fixed ? repaired : broken };
  return (
    <div className={`scene-frame ${wide ? `scene-wide scene-${focus}` : ''} ${className}`}>
      <svg
        className="house-art scene-art"
        viewBox="0 0 800 600"
        preserveAspectRatio={CROPS[focus]}
        {...spoken}
      >
        <Drawing fixed={fixed} wide={wide} />
      </svg>
    </div>
  );
}
