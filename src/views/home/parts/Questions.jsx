import { Plus } from 'lucide-react';
import FrontDoor from './FrontDoor';

const QUESTIONS = [
  {
    q: 'Can I send something that isn’t listed?',
    a: 'Yes. Write it on the request in your own words. If it isn’t work we take on, we’ll say so.',
  },
  {
    q: 'Is any job too small?',
    a: 'Send it anyway. One sticking door or one loose shelf is a normal request.',
  },
  {
    q: 'Do I need photos?',
    a: 'No. A sentence about what is wrong and where it is in the house is enough to start.',
  },
  {
    q: 'Can I send more than one job?',
    a: 'Yes. Put everything on one list, inside and out, so it can all be looked at together.',
  },
  {
    q: 'What should I have ready?',
    a: 'A rough size where size matters, like the TV or the hole in the wall. If you already have the new knob, shelf or paint, say so on the list.',
  },
  {
    q: 'What about wiring, gas or plumbing?',
    a: 'Work that needs a licensed trade should go to one. Call an electrician or a plumber for that part, and send us the rest.',
  },
];

/** Six answers beside the open front door. */
export default function Questions() {
  return (
    <section aria-labelledby="questions" className="bg-paint-clay text-ink">
      <div className="page grid gap-x-[6vw] lg:grid-cols-[1fr_minmax(0,38rem)]">
        <div className="section">
          <h2 id="questions" className="text-[clamp(2.75rem,6vw,5rem)] leading-[0.95]">
            Questions
          </h2>
          <div className="mt-8 border-t-2 border-ink lg:mt-12">
            {QUESTIONS.map(({ q, a }, index) => (
              <details key={q} open={index === 0} className="home-question border-b-2 border-ink">
                <summary className="flex min-h-[4rem] cursor-pointer items-center justify-between gap-6 py-4">
                  <h3 className="text-[1.375rem] leading-[1.1] lg:text-[1.75rem]">{q}</h3>
                  <Plus size={28} aria-hidden="true" className="shrink-0" />
                </summary>
                <p className="max-w-[52ch] pb-6 text-lg">{a}</p>
              </details>
            ))}
          </div>
        </div>
        <FrontDoor className="home-standing self-end" />
      </div>
      <div className="home-floor" />
    </section>
  );
}
