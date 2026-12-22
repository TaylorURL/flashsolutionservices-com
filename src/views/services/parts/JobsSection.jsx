import Worker from '../../../components/figures/Worker';
import Ground from '../../../components/grounds/Ground';
import Standing from '../../../components/grounds/Standing';
import { wallOf } from '../../../constants/services/ServicePageConstants';
import JobHolder from './JobHolder';

// Where the holder leaves room for someone to work beside it.
const POSES = { chest: 'kneel', pickets: 'carry' };

/** Every job in the service, on something that belongs to the work. */
export default function JobsSection({ service: { jobs }, layout }) {
  const { jobsAs, titles, ground, jobsGround = ground } = layout;
  const pose = POSES[jobsAs];
  return (
    <section
      aria-labelledby="jobs"
      className={`jobs jobs-${jobsAs} ${wallOf(layout, 'jobs')} text-ink`}
    >
      <div className="page jobs-wall">
        <h2 id="jobs" className="jobs-title">
          {titles.jobs}
        </h2>
        <JobHolder as={jobsAs} jobs={jobs} />
      </div>
      <Ground kind={jobsGround}>
        {pose && (
          <Standing box="-60 -120 120 124" className="jobs-worker">
            <Worker pose={pose} />
          </Standing>
        )}
      </Ground>
    </section>
  );
}
