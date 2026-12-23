import { Link } from 'react-router-dom';
import Clipboard from '../../../components/boards/Clipboard';
import Lion from '../../../components/figures/Lion';
import Ground from '../../../components/grounds/Ground';
import RequestLink from '../../../components/layout/RequestLink';
import { Hammer, PaintCan, TapeMeasure, Toolbox } from '../../../components/tools/Tools';

function Workbench() {
  return (
    <svg className="house-art workbench" viewBox="0 0 480 440" aria-hidden="true">
      <path className="f-oak-dark" d="M96 4H384V18H96Z" />
      <Hammer x={170} y={14} />
      <path className="f-steel" d="M236 18H252L256 126L244 134L232 126Z" />
      <path className="f-rust" d="M228 18H260V50H228Z" />
      <path className="f-lumber" d="M302 18H322L386 104V120H302Z" />
      <path className="thin" d="M302 40h8M302 58h12M302 76h8M302 94h12" />
      <Toolbox x={112} y={232} />
      <PaintCan x={262} y={230} paint="f-mint" />
      <TapeMeasure x={378} y={232} />
      <path className="f-oak-dark" d="M34 254H74V424H34ZM406 254H446V424H406Z" />
      <path className="f-oak" d="M60 366H420V384H60Z" />
      <path className="f-oak" d="M4 230H476V258H4Z" />
      <path className="seam" d="M20 244H180M220 248H440" />
      <path className="f-card" d="M308 300H396V366H308Z" />
      <path className="f-card-tape thin" d="M344 300H360V322H344Z" />
      <Lion pose="sleep" x={180} y={366} scale={3} />
    </svg>
  );
}

/** For a job the page does not name: a note to ask about it, and the checklist for whoever is not sure yet. */
export default function NotListed() {
  return (
    <section className="paint-sage text-ink">
      <div className="page unlisted">
        <div className="cork">
          <div className="cork-note">
            <h2 className="text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[0.95]">
              Not on this page? Ask us.
            </h2>
            <p className="mb-6 mt-4 text-xl leading-snug">
              Write any other repair in the box on the request form.
            </p>
            <RequestLink />
          </div>
        </div>
        <Workbench />
        <Clipboard>
          <h2 className="text-[clamp(2rem,3.2vw,3rem)] leading-none">Not sure what needs doing?</h2>
          <p className="mb-6 mt-4 text-xl leading-snug">
            Walk through the house with our checklist and tick what you see.
          </p>
          <Link to="/walkthrough" className="btn-line mb-3">
            Walk your house
          </Link>
        </Clipboard>
      </div>
      <Ground />
    </section>
  );
}
