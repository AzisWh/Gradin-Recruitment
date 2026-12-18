import type { BrandAward } from '../data/siteContent';

interface AwardCardProps {
  award: BrandAward;
  className?: string;
  aosDelay?: number;
}

export function AwardCard({
  award,
  className = '',
  aosDelay = 0,
}: AwardCardProps) {
  return (
    <article
      data-aos="fade-up"
      data-aos-delay={aosDelay}
      className={`flex h-full flex-col items-center rounded-[16px] border border-border bg-surface p-5 text-center sm:p-6 ${className}`}
    >
      <div className="w-full overflow-hidden rounded-[10px] bg-off-white">
        <img
          src={award.image}
          alt={award.imageAlt}
          width={640}
          height={640}
          loading="lazy"
          decoding="async"
          className="aspect-square w-full object-cover"
        />
      </div>

      <h3 className="mt-5 font-display text-[19px] leading-[1.3] font-semibold text-primary sm:text-[20px]">
        {award.title}
      </h3>
      <p className="mt-1.5 text-[13px] font-medium tracking-[0.08em] text-secondary">
        {award.period}
      </p>
    </article>
  );
}
