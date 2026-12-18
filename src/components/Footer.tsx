import {
  BRAND_INFO,
  FOOTER_COMPANY,
  FOOTER_CONTACT,
  FOOTER_PRODUCTS,
  type InfoModalKey,
} from '../data/siteContent';

interface FooterProps {
  onOpenModal: (key: InfoModalKey) => void;
}

export function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer id="contact" className="bg-primary text-off-white">
      <div className="mx-auto max-w-[1200px] px-5 pt-12 pb-8 sm:px-8 sm:pt-14 sm:pb-10 lg:px-10 lg:pt-16 lg:pb-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-10 lg:grid-cols-12 lg:gap-8">
          {/* Group 1: Brand */}
          <div className="lg:col-span-4">
            <a
              href="#top"
              aria-label={`${BRAND_INFO.name} back to top`}
              className="inline-flex min-h-[44px] items-center gap-2.5 text-off-white transition-opacity duration-150 hover:opacity-85 focus-visible:outline-cream"
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                className="h-7 w-7 shrink-0"
              >
                <rect
                  x="1.5"
                  y="1.5"
                  width="29"
                  height="29"
                  rx="7.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
                <path
                  d="M16 7.5C12.7 12.1 10.5 14.9 10.5 18.2C10.5 21.2376 12.9624 23.7 16 23.7C19.0376 23.7 21.5 21.2376 21.5 18.2C21.5 14.9 19.3 12.1 16 7.5Z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M13.6 18.5C13.6 19.8255 14.6745 20.9 16 20.9"
                  stroke="#A7B89A"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="font-display text-[20px] font-semibold tracking-[0.14em] text-off-white sm:text-[22px]">
                {BRAND_INFO.name}
              </span>
            </a>

            <p className="mt-4 max-w-[34ch] text-[14px] leading-[1.68] text-cream/90">
              {BRAND_INFO.footerDescription}
            </p>

            <div className="mt-6 flex items-center gap-3" aria-label="Social media">
              <button
                type="button"
                onClick={() => onOpenModal('facebook')}
                aria-label="HYDROVA Facebook details"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sage/35 text-cream transition-colors duration-150 hover:border-cream hover:bg-secondary/40 active:bg-secondary/60 focus-visible:outline-cream"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M14.5 20V13H17L17.4 10H14.5V8.2C14.5 7.3 14.8 6.7 16.1 6.7H17.5V4.1C17.2 4.1 16.3 4 15.2 4C12.9 4 11.4 5.4 11.4 7.9V10H9V13H11.4V20H14.5Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={() => onOpenModal('instagram')}
                aria-label="HYDROVA Instagram details"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-sage/35 text-cream transition-colors duration-150 hover:border-cream hover:bg-secondary/40 active:bg-secondary/60 focus-visible:outline-cream"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect
                    x="3.5"
                    y="3.5"
                    width="17"
                    height="17"
                    rx="5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx="12"
                    cy="12"
                    r="3.8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
                </svg>
              </button>
            </div>
          </div>

          {/* Group 2: Contact */}
          <div className="lg:col-span-3">
            <h2 className="text-[12px] font-semibold tracking-[0.12em] text-sage uppercase">
              {FOOTER_CONTACT.heading}
            </h2>
            <address className="mt-4 not-italic">
              <dl className="space-y-2.5 text-[14px] leading-[1.55]">
                {FOOTER_CONTACT.details.map((item) => (
                  <div key={item.label} className="flex flex-col">
                    <dt className="text-[11px] font-medium tracking-[0.06em] text-sage uppercase">
                      {item.label}
                    </dt>
                    <dd className="m-0 text-cream/95">
                      {'href' in item && item.href ? (
                        <a
                          href={item.href}
                          className="transition-colors duration-150 hover:text-off-white focus-visible:outline-cream"
                        >
                          {item.value}
                        </a>
                      ) : 'modalKey' in item && item.modalKey ? (
                        <button
                          type="button"
                          onClick={() => onOpenModal(item.modalKey)}
                          className="text-left transition-colors duration-150 hover:text-off-white focus-visible:outline-cream"
                        >
                          {item.value}
                        </button>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </address>
          </div>

          {/* Group 3: Products */}
          <div className="lg:col-span-2">
            <h2 className="text-[12px] font-semibold tracking-[0.12em] text-sage uppercase">
              Products
            </h2>
            <nav aria-label="Product links" className="mt-4">
              <ul className="space-y-2.5 text-[14px]">
                {FOOTER_PRODUCTS.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="inline-flex min-h-[32px] items-center text-cream/90 transition-colors duration-150 hover:text-off-white focus-visible:outline-cream"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => item.modalKey && onOpenModal(item.modalKey)}
                        className="inline-flex min-h-[32px] items-center text-cream/90 transition-colors duration-150 hover:text-off-white focus-visible:outline-cream"
                      >
                        {item.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Group 4: Company */}
          <div className="lg:col-span-3">
            <h2 className="text-[12px] font-semibold tracking-[0.12em] text-sage uppercase">
              Company
            </h2>
            <nav aria-label="Company links" className="mt-4">
              <ul className="space-y-2.5 text-[14px]">
                {FOOTER_COMPANY.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="inline-flex min-h-[32px] items-center text-cream/90 transition-colors duration-150 hover:text-off-white focus-visible:outline-cream"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => item.modalKey && onOpenModal(item.modalKey)}
                        className="inline-flex min-h-[32px] items-center text-cream/90 transition-colors duration-150 hover:text-off-white focus-visible:outline-cream"
                      >
                        {item.label}
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-sage/25 pt-6 sm:mt-12 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-cream/90">{BRAND_INFO.copyright}</p>
          <p className="text-[12px] text-sage">
            Fictional brand showcase crafted for frontend evaluation.
          </p>
        </div>
      </div>
    </footer>
  );
}
