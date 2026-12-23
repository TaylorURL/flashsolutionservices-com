import SignSnapshot from './SignSnapshot';

/** What a visitor sees at home when the work is due: a picture of one sign beside all four. */
export default function SignsSection({ service, layout: { flip, titles } }) {
  return (
    <section aria-labelledby="signs" className="section">
      <div className="page grid items-center gap-x-[6vw] gap-y-8 lg:grid-cols-2">
        <SignSnapshot slug={service.slug} className={flip ? 'lg:order-last' : ''} />
        <div className="max-lg:order-first">
          <h2 id="signs" className="title max-w-[16ch]">
            {titles.signs}
          </h2>
          <ul className="mt-6 text-lg leading-relaxed lg:mt-8">
            {service.signs.map((sign) => (
              <li key={sign} className="border-t border-ink-line py-4">
                {sign}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
