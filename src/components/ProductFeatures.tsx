import { FEATURES_SECTION, PRODUCT_FEATURES } from '../data/siteContent';
import { FeatureCard } from './FeatureCard';

export function ProductFeatures() {
  return (
    <section
      id="products"
      aria-labelledby="features-heading"
      className="border-t border-border bg-off-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-20">
        <div className="max-w-[580px]" data-aos="fade-up">
          <h2
            id="features-heading"
            className="font-display text-[30px] leading-[1.16] font-semibold tracking-[-0.015em] text-primary sm:text-[36px] lg:text-[42px]"
          >
            {FEATURES_SECTION.heading}
          </h2>
          <p className="mt-3 text-[15px] leading-[1.65] text-text-muted-aa sm:text-[16px] lg:mt-4 lg:text-[17px]">
            {FEATURES_SECTION.description}
          </p>
        </div>

        <div
          id="product-gallery"
          className="mt-8 grid scroll-mt-6 grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:mt-12 lg:grid-cols-4 lg:gap-6"
        >
          {PRODUCT_FEATURES.map((feature, idx) => (
            <FeatureCard
              key={feature.id}
              feature={feature}
              reverseOnMobile={idx % 2 === 1}
              aosDelay={idx * 80}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
