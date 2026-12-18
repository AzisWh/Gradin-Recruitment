import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Awards } from './components/Awards';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InfoModal, type ModalContent } from './components/InfoModal';
import { Marketplace } from './components/Marketplace';
import { ProductFeatures } from './components/ProductFeatures';
import {
  INFO_MODALS,
  type InfoModalKey,
  type MarketplaceChannel,
} from './data/siteContent';

export default function App() {
  const [activeModal, setActiveModal] = useState<ModalContent | null>(null);

  useEffect(() => {
    AOS.init({
      once: true,
      duration: 600,
      easing: 'ease-out-cubic',
      offset: 48,
      disable: () =>
        window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    });
  }, []);

  const handleOpenInfoModal = (key: InfoModalKey) => {
    setActiveModal(INFO_MODALS[key]);
  };

  const handleSelectMarketplace = (channel: MarketplaceChannel) => {
    setActiveModal({
      eyebrow: 'MARKETPLACE AVAILABILITY',
      title: channel.storeName,
      description: `${channel.note} HYDROVA is a fictional brand showcase, so no external checkout URL is linked.`,
      details: [
        'Available colors: Forest Green, Sage, Warm Cream, Terracotta, Matte Black, Brushed Steel',
        'Capacities: Compact, Everyday Medium, and Large',
        'Includes one-year illustrative product warranty',
      ],
      actionLabel: 'Explore Product Features',
      actionHref: '#products',
    });
  };

  return (
    <div id="top" className="flex min-h-screen flex-col bg-off-white text-text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-off-white"
      >
        Skip to main content
      </a>

      <Header onOpenModal={handleOpenInfoModal} />

      <main id="main-content" className="flex-1">
        <Hero />
        <ProductFeatures />
        <Awards />
        <Marketplace onSelectChannel={handleSelectMarketplace} />
      </main>

      <Footer onOpenModal={handleOpenInfoModal} />

      <InfoModal
        content={activeModal}
        onClose={() => setActiveModal(null)}
      />
    </div>
  );
}
