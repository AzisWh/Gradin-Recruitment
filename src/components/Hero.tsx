import { HERO_CONTENT } from '../data/siteContent';

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="bg-off-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16 lg:px-10 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5" data-aos="fade-up">
            <p className="text-[11px] font-semibold tracking-[0.14em] text-secondary uppercase sm:text-[12px]">
              {HERO_CONTENT.eyebrow}
            </p>
            <h1
              id="hero-heading"
              className="mt-3.5 font-display text-[40px] leading-[1.08] font-semibold tracking-[-0.02em] text-primary sm:mt-4 sm:text-[52px] lg:text-[64px]"
            >
              {HERO_CONTENT.heading}
            </h1>
            <p className="mt-4 max-w-[44ch] text-[15px] leading-[1.68] text-text-muted-aa sm:mt-5 sm:text-[16px] lg:mt-6 lg:text-[17px]">
              {HERO_CONTENT.description}
            </p>
            <div className="mt-7 sm:mt-8 lg:mt-9">
              <a
                href={HERO_CONTENT.ctaHref}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-primary px-7 py-3.5 text-[14px] font-medium tracking-[0.01em] text-off-white transition-colors duration-150 hover:bg-secondary active:bg-primary/90 sm:text-[15px]"
              >
                {HERO_CONTENT.ctaLabel}
              </a>
            </div>
          </div>

          <figure
            data-aos="fade-up"
            data-aos-delay="100"
            className="m-0 overflow-hidden rounded-[16px] border border-border bg-cream/40 lg:col-span-7 lg:rounded-[20px]"
          >
            <img
              src={HERO_CONTENT.image}
              alt={HERO_CONTENT.imageAlt}
              width={1200}
              height={900}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
