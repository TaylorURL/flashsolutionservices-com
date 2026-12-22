import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { services } from '../../constants/services/ServiceConstants';
import ServiceScene from './ServiceScene';

const KEY_STEP = 5;
// How far each key moves the handle to the right.
const KEY_MOVES = {
  ArrowLeft: -KEY_STEP,
  ArrowDown: KEY_STEP,
  ArrowRight: KEY_STEP,
  ArrowUp: -KEY_STEP,
};

/**
 * One repair before and after, with a handle to wipe between them. `className` sets its shape.
 * `wide` and `focus` are those of ServiceScene.
 */
export default function RevealScene({
  slug,
  wide = false,
  focus = 'center',
  className = 'aspect-[4/3] w-full',
}) {
  // How much of the width still shows the fault, from the left.
  const [broken, setBroken] = useState(50);
  const { name } = services.find((service) => service.slug === slug);
  const beforeTouch = useRef(broken);

  const nudge = (event) => {
    const move = KEY_MOVES[event.key];
    if (!move) return;
    event.preventDefault();
    setBroken(Math.min(100, Math.max(0, Math.round(broken + move))));
  };

  return (
    <div className={`reveal ${className}`} style={{ '--broken': `${broken}%` }}>
      <div className="reveal-layer">
        <ServiceScene slug={slug} fixed wide={wide} focus={focus} />
        <span className="reveal-label reveal-label-after">After</span>
      </div>
      <div className="reveal-layer reveal-before">
        <ServiceScene slug={slug} wide={wide} focus={focus} />
        <span className="reveal-label reveal-label-before">Before</span>
      </div>
      <input
        type="range"
        // The repair shows to the right of the handle, so its share grows from right to left.
        dir="rtl"
        className="reveal-range"
        min="0"
        max="100"
        step="0.1"
        value={100 - broken}
        aria-label={`${name}, before and after`}
        aria-valuetext={`${Math.round(100 - broken)}% fixed`}
        onChange={(event) => setBroken(100 - Number(event.target.value))}
        onKeyDown={nudge}
        onPointerDown={() => {
          beforeTouch.current = broken;
        }}
        // The browser cancels a touch that turns into a scroll, so scrolling past leaves the wipe alone.
        onPointerCancel={() => setBroken(beforeTouch.current)}
      />
      <span className="reveal-line" aria-hidden="true">
        <span className="reveal-handle">
          <MoveHorizontal size={28} strokeWidth={2.5} />
        </span>
      </span>
    </div>
  );
}
