import StepScene from '../../../components/scenes/StepScene';

const steps = [
  { step: 'list', text: 'Send the list of what needs fixing.' },
  { step: 'look', text: 'We look it over with you.' },
  { step: 'fix', text: 'We fix it.' },
];

/** The job in three pictures, left to right. */
export default function HowItGoes() {
  return (
    <section aria-labelledby="how-it-goes" className="section bg-panel">
      <div className="page">
        <h2 id="how-it-goes" className="title">
          How it goes
        </h2>
        <ol className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-3 lg:mt-12">
          {steps.map(({ step, text }, index) => (
            <li key={step}>
              <StepScene step={step} className="picture aspect-[4/3]" />
              <p className="mt-4 flex gap-3 text-xl font-semibold leading-snug text-ink">
                <span aria-hidden="true" className="text-ink-body">
                  {index + 1}
                </span>
                {text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
