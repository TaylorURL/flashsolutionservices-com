import { Check, Plus } from 'lucide-react';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { useJobList } from '../../hooks/requests/useJobList';

/** Puts a service on the list, or takes it off. It turns blue once the service is picked. */
export default function PickButton({ slug, describedBy }) {
  const { isPicked, toggle } = useJobList();
  const picked = isPicked(slug);
  const Icon = picked ? Check : Plus;
  return (
    <button
      type="button"
      aria-describedby={describedBy}
      onClick={() => toggle(slug)}
      className={`btn-line ${picked ? 'btn-picked' : ''}`}
    >
      <Icon size={iconSize.text} aria-hidden="true" />
      {picked ? 'On Your List' : 'Add to My List'}
    </button>
  );
}
