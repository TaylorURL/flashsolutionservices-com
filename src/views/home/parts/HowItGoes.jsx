import StepScene from '../../../components/scenes/StepScene';

const steps = [
  { step: 'list', text: 'Send the list of what needs fixing.' },
  { step: 'look', text: 'We look it over with you.' },
  { step: 'fix', text: 'We fix it.' },
];

/** Three rooms side by side with no gap, so the job reads left to right as one strip. */
export default function HowItGoes() {
  return (
    <section aria-labelledby="how-it-goes" className="bg-paint-butter text-ink">
      <h2
        id="how-it-goes"
        className="page pb-10 pt-14 text-[clamp(2.75rem,6vw,5rem)] leading-[0.95] lg:pb-14 lg:pt-20"
      >
        How it goes
      </h2>
      <ol className="grid gap-0.5 border-y-2 border-ink bg-ink md:grid-cols-3">
        {steps.map(({ step, text }) => (
          <li key={step} className="flex flex-col">
            <StepScene step={step} className="aspect-[4/3] w-full md:aspect-square" />
            <p className="grow border-t-2 border-ink bg-white px-gutter py-6 font-display text-[clamp(1.5rem,2.6vw,2.75rem)] font-extrabold leading-[1.05] tracking-tight md:px-[2.5vw] md:py-9">
              {text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
