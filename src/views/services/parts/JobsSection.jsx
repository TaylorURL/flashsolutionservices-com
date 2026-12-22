import Worker from '../../../components/figures/Worker';
import Ground from '../../../components/grounds/Ground';
import Standing from '../../../components/grounds/Standing';
import { CaulkGun, Drill, Level, PaintCan, Screwdriver } from '../../../components/scenes/Tools';

// What lies on the tool chest: the tools of the work at hand.
const TOOLS = {
  walls: (
    <>
      <PaintCan x={110} y={118} paint="f-fern" />
      <Screwdriver x={330} y={110} turn={-4} />
    </>
  ),
  mounting: (
    <>
      <Level x={150} y={118} />
      <Drill x={340} y={118} />
    </>
  ),
  cabinets: (
    <>
      <Drill x={90} y={118} />
      <Screwdriver x={300} y={109} turn={3} />
    </>
  ),
  assembly: (
    <>
      <Screwdriver x={110} y={109} turn={-3} />
      <Drill x={330} y={118} />
    </>
  ),
  caulk: <CaulkGun x={230} y={90} />,
};

function ToolChest({ slug, jobs }) {
  return (
    <div className="chest">
      <svg className="house-art chest-tools" viewBox="0 0 460 120" aria-hidden="true">
        {TOOLS[slug]}
      </svg>
      <ul className="chest-body">
        {jobs.map((job) => (
          <li key={job} className="chest-drawer">
            {job}
          </li>
        ))}
      </ul>
      <div aria-hidden="true" className="chest-wheels" />
    </div>
  );
}

function TagRail({ jobs }) {
  return (
    <ul className="tag-rail">
      {jobs.map((job) => (
        <li key={job} className="tag">
          <span className="tag-card">{job}</span>
        </li>
      ))}
    </ul>
  );
}

/** Every job in the service, as the drawers of a tool chest or as tags hung on a rail. */
export default function JobsSection({ service: { slug, jobs }, layout }) {
  const chest = layout.jobsAs === 'chest';
  return (
    <section
      aria-labelledby="jobs"
      className={`jobs jobs-${layout.jobsAs} paint-${layout.accent} text-ink`}
    >
      <div className="page jobs-wall">
        <h2 id="jobs" className="jobs-title">
          {layout.titles.jobs}
        </h2>
        {chest ? <ToolChest slug={slug} jobs={jobs} /> : <TagRail jobs={jobs} />}
      </div>
      <Ground kind={layout.ground}>
        <Standing box="-60 -120 120 124" className={`jobs-worker ${chest ? '' : 'jobs-walker'}`}>
          <Worker pose={chest ? 'kneel' : 'carry'} />
        </Standing>
      </Ground>
    </section>
  );
}
