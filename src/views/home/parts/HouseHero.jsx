import House from '../../../components/houses/House';
import RequestLink from '../../../components/layout/RequestLink';

/** The first screen: the headline stands in the sky over the yard, beside the house. */
export default function HouseHero() {
  return (
    <section className="house-stage lg:pt-4">
      <div className="house-words page">
        <div className="pb-5 pt-6 sm:pb-8 sm:pt-10 lg:max-w-[34cqw] lg:pb-0 lg:pt-[4cqw]">
          <h1 className="text-[clamp(3rem,13.5cqw,5.5rem)] leading-[0.9] tracking-[-0.04em] lg:text-[clamp(3.5rem,6cqw,6.5rem)]">
            Tape it. <br />
            We’ll fix it.
          </h1>
          <p className="mt-4 max-w-[36ch] text-[1.0625rem] leading-snug lg:mt-6 lg:text-lg lg:leading-normal">
            Flash Solution Services does the small repairs around your home. Tap what needs fixing
            in the house.
          </p>
          <RequestLink className="mt-6 max-sm:hidden" />
        </div>
      </div>
      <House />
    </section>
  );
}
