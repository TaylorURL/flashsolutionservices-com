import { Link } from 'react-router-dom';
import ServiceScene from '../../../components/scenes/ServiceScene';
import { findService, servicePath } from '../../../constants/services/ServiceConstants';
import { useJobList } from '../../../hooks/requests/useJobList';

/** Two more rooms of the house, each the way into another service. */
export default function NextServices({ service }) {
  const { isPicked } = useJobList();
  const rooms = service.related.map(findService);
  return (
    <section
      aria-labelledby="next"
      className={`paint-${rooms[0].paint} border-t-[2.5px] border-ink text-ink`}
    >
      <h2
        id="next"
        className="page pb-8 pt-12 text-[clamp(2.25rem,4.6vw,4.25rem)] leading-[0.95] lg:pb-10 lg:pt-16"
      >
        While you are at it
      </h2>
      <ul className="next-rooms">
        {rooms.map(({ slug, name, fault, paint }) => (
          <li key={slug}>
            <Link to={servicePath(slug)} className={`next-room paint-${paint} group text-ink`}>
              <ServiceScene slug={slug} fixed={isPicked(slug)} decorative className="next-scene" />
              <span className="next-words">
                <span className="next-name group-hover:decoration-current">{name}</span>
                <span className="block text-lg">{fault}?</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
