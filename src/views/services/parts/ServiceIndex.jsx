import { Bath, BedDouble, Columns2, DoorOpen, Fence, House, PaintRoller, Tv } from 'lucide-react';
import { Link } from 'react-router-dom';
import { services } from '../../../constants/services/ServiceConstants';

const ICONS = {
  walls: PaintRoller,
  doors: DoorOpen,
  mounting: Tv,
  cabinets: Columns2,
  caulk: Bath,
  assembly: BedDouble,
  gutters: House,
  fences: Fence,
};

/** The eight services, each with its icon. Each leads to its service further down the page. */
export default function ServiceIndex() {
  return (
    <nav aria-label="Services on this page">
      <ul className="service-index">
        {services.map(({ slug, name }) => {
          const Icon = ICONS[slug];
          return (
            <li key={slug}>
              <Link to={`#${slug}`} className="service-tile">
                <Icon size={30} strokeWidth={1.5} aria-hidden="true" />
                {name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
