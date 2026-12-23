import { Link } from 'react-router-dom';
import RequestLink from '../../../components/layout/RequestLink';

/** For a job the page does not name: a way to ask about it, and the checklist for whoever is not sure yet. */
export default function NotListed() {
  return (
    <section className="section">
      <div className="page grid gap-x-[6vw] gap-y-12 lg:grid-cols-2">
        <div className="border-t border-ink pt-6">
          <h2 className="title">Not on this page? Ask us.</h2>
          <p className="mb-7 mt-3 max-w-[40ch] text-lg leading-relaxed">
            Write any other repair in the box on the request form.
          </p>
          <RequestLink />
        </div>
        <div className="border-t border-ink pt-6">
          <h2 className="title">Not sure what needs doing?</h2>
          <p className="mb-7 mt-3 max-w-[40ch] text-lg leading-relaxed">
            Walk through the house with our checklist and tick what you see.
          </p>
          <Link to="/walkthrough" className="btn-line">
            Walk Your House
          </Link>
        </div>
      </div>
    </section>
  );
}
