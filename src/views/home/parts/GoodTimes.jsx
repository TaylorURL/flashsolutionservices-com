const TIMES = [
  {
    name: 'Moving in',
    text: 'The beds are in boxes, the TV is on the floor and one door never quite shuts.',
  },
  {
    name: 'Getting ready to sell',
    text: 'Buyers see the scuffed wall, the loose gutter and the crooked cabinet first.',
  },
  {
    name: 'Between tenants',
    text: 'The place is empty, so nail holes, worn caulk and a loose lock are easy to get to.',
  },
  {
    name: 'The list that never gets shorter',
    text: 'Every job on it is small, and there is always another weekend.',
  },
];

/** Four times small jobs pile up. */
export default function GoodTimes() {
  return (
    <section aria-labelledby="good-times" className="section">
      <div className="page grid gap-x-[6vw] gap-y-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <h2 id="good-times" className="title max-w-[12ch]">
          Good times to send a list
        </h2>
        <ul className="grid gap-x-12 sm:grid-cols-2">
          {TIMES.map(({ name, text }) => (
            <li key={name} className="border-t border-ink-line py-6 lg:py-8">
              <h3 className="text-xl leading-snug lg:text-2xl">{name}</h3>
              <p className="mt-2 max-w-[38ch] text-lg leading-relaxed">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
