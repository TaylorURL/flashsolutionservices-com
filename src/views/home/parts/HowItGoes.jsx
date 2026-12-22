const steps = ['Send the list of what needs fixing.', 'We look it over with you.', 'We fix it.'];

export default function HowItGoes() {
  return (
    <section aria-labelledby="how-it-goes" className="bg-panel">
      <div className="page section grid gap-8 lg:grid-cols-[minmax(20rem,25rem)_1fr] lg:gap-x-[5vw]">
        <h2 id="how-it-goes" className="text-[clamp(2.75rem,6vw,5rem)] leading-[0.95]">
          How it goes
        </h2>
        <ol className="font-display text-[clamp(1.75rem,3.4vw,3rem)] font-bold leading-[1.1] tracking-tight text-ink">
          {steps.map((step) => (
            <li key={step} className="border-t border-ink-line py-5 first:border-t-0 first:pt-0">
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
