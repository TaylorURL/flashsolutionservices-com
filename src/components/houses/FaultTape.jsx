import { useState } from 'react';
import { Check } from 'lucide-react';
import { services } from '../../constants/services/ServiceConstants';
import { useJobList } from '../../hooks/requests/useJobList';
import TapeStrip from '../tape/TapeStrip';

/**
 * The tape on one fault, in house units inside its room; `fromRight` measures `x` from the right.
 * `repair` is the point where the check mark goes once the fault is fixed.
 * `roomyY` replaces `y` where the room is drawn large enough for the tape to sit higher.
 */
export default function FaultTape({ slug, x, y, roomyY = y, repair, tilt, fromRight = false }) {
  const { isPicked, toggle } = useJobList();
  // Only a press peels the tape: a list kept from an earlier page shows its repairs already done.
  const [pressed, setPressed] = useState(false);
  const { fault } = services.find((service) => service.slug === slug);
  const fixed = isPicked(slug);
  const place = {
    '--tight-y': y,
    '--roomy-y': roomyY,
    '--x': x,
    '--repair-x': repair[0],
    '--repair-y': repair[1],
  };

  return (
    <button
      type="button"
      aria-pressed={fixed}
      aria-label={fault}
      style={place}
      className={`fault fault-${slug} ${fromRight ? 'fault-right' : 'fault-left'} ${pressed ? 'fault-pressed' : ''}`}
      onClick={() => {
        setPressed(true);
        toggle(slug);
      }}
    >
      <TapeStrip tilt={tilt} className="fault-tape">
        {fault}
      </TapeStrip>
      <span className="fault-check">
        <Check size={18} strokeWidth={3} aria-hidden="true" />
      </span>
    </button>
  );
}
