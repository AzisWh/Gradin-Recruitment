import {
  MARKETPLACE_CHANNELS,
  MARKETPLACE_SECTION,
  type MarketplaceChannel,
} from '../data/siteContent';

interface MarketplaceProps {
  onSelectChannel: (channel: MarketplaceChannel) => void;
}

export function Marketplace({ onSelectChannel }: MarketplaceProps) {
  return (
    <section
      id="marketplace"
      aria-labelledby="marketplace-heading"
      className="bg-off-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-20">
        <div
          data-aos="fade-up"
          className="rounded-[16px] border border-border bg-surface px-5 py-10 text-center sm:px-10 sm:py-14 lg:px-14 lg:py-16"
        >
          <h2
            id="marketplace-heading"
            className="font-display text-[30px] leading-[1.16] font-semibold tracking-[-0.015em] text-primary sm:text-[36px] lg:text-[42px]"
          >
            {MARKETPLACE_SECTION.heading}
          </h2>
          <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-[1.65] text-text-muted-aa sm:text-[16px] lg:mt-4 lg:text-[17px]">
            {MARKETPLACE_SECTION.description}
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-4 lg:flex-nowrap">
            {MARKETPLACE_CHANNELS.map((channel, idx) => (
              <button
                key={channel.id}
                type="button"
                onClick={() => onSelectChannel(channel)}
                className={`inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-primary/20 bg-off-white px-6 py-3 text-[14px] font-medium tracking-[0.01em] text-primary transition-colors duration-150 hover:border-primary hover:bg-primary hover:text-off-white active:bg-secondary sm:w-auto sm:min-w-[148px] lg:min-w-[156px] ${
                  idx === MARKETPLACE_CHANNELS.length - 1
                    ? 'col-span-2 sm:col-span-1'
                    : ''
                }`}
              >
                {channel.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
