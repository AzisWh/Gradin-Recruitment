import { AWARDS_SECTION, BRAND_AWARDS } from '../data/siteContent';
import { AwardCard } from './AwardCard';

export function Awards() {
  return (
    <section
      id="awards"
      aria-labelledby="awards-heading"
      className="border-y border-border bg-cream"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-[580px] text-center" data-aos="fade-up">
          <h2
            id="awards-heading"
            className="font-display text-[30px] leading-[1.16] font-semibold tracking-[-0.015em] text-primary sm:text-[36px] lg:text-[42px]"
          >
            {AWARDS_SECTION.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-text-muted-aa sm:text-[16px] lg:mt-4 lg:text-[17px]">
            {AWARDS_SECTION.description}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 md:grid-cols-3 lg:mt-12 lg:gap-6">
          {BRAND_AWARDS.map((award, idx) => (
            <AwardCard
              key={award.id}
              award={award}
              aosDelay={idx * 80}
              className={
                idx === 2
                  ? 'sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-10px)] md:col-span-1 md:max-w-none'
                  : ''
              }
            />
          ))}
        </div>

        <p className="mt-6 text-center text-[12px] text-text-muted-aa">
          {AWARDS_SECTION.illustrativeNote}
        </p>
      </div>
    </section>
  );
}
