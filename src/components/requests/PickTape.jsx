import { Check, Plus } from 'lucide-react';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { useJobList } from '../../hooks/requests/useJobList';
import TapeStrip from '../tape/TapeStrip';

/** The strip that puts a service on the list. It turns blue once the service is picked. */
export default function PickTape({ slug, describedBy, className = '' }) {
  const { isPicked, toggle } = useJobList();
  const picked = isPicked(slug);
  const Icon = picked ? Check : Plus;
  return (
    <TapeStrip
      as="button"
      type="button"
      tilt={picked ? -2 : 0}
      aria-describedby={describedBy}
      onClick={() => toggle(slug)}
      className={`min-h-[3.25rem] px-5 text-lg ${picked ? '' : 'pick-blank'} ${className}`}
    >
      <span className="flex items-center gap-2">
        <Icon size={iconSize.text} strokeWidth={2.5} aria-hidden="true" />
        {picked ? 'On your list' : 'Add to my list'}
      </span>
    </TapeStrip>
  );
}
