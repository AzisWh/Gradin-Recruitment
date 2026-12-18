import type { ProductFeature } from '../data/siteContent';

interface FeatureCardProps {
  feature: ProductFeature;
  reverseOnMobile?: boolean;
  aosDelay?: number;
}

export function FeatureCard({
  feature,
  reverseOnMobile = false,
  aosDelay = 0,
}: FeatureCardProps) {
  return (
    <article
      id={`feature-${feature.id}`}
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className={`flex h-full scroll-mt-6 flex-col overflow-hidden rounded-[14px] border border-border bg-surface sm:flex-col ${
        reverseOnMobile ? 'min-[480px]:flex-row-reverse' : 'min-[480px]:flex-row'
      }`}
    >
      <div className="aspect-[4/3] w-full shrink-0 overflow-hidden bg-cream/35 min-[480px]:aspect-auto min-[480px]:w-[44%] sm:aspect-[4/3] sm:w-full">
        <img
          src={feature.image}
          alt={feature.imageAlt}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-center p-4 sm:justify-start sm:p-5 lg:p-6">
        <span className="text-[11px] font-semibold tracking-[0.12em] text-secondary">
          {feature.index}
        </span>
        <h3 className="mt-1.5 font-display text-[18px] leading-[1.3] font-semibold text-primary sm:text-[19px] lg:text-[20px]">
          {feature.title}
        </h3>
        <p className="mt-2 text-[14px] leading-[1.6] text-text-muted-aa sm:text-[15px]">
          {feature.description}
        </p>
      </div>
    </article>
  );
}
