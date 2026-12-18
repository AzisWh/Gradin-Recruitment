import type { ModalContent } from '../components/InfoModal';

export interface NavItem {
  label: string;
  href?: string;
  modalKey?: InfoModalKey;
}

export interface ProductFeature {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface BrandAward {
  id: string;
  title: string;
  period: string;
  image: string;
  imageAlt: string;
}

export interface MarketplaceChannel {
  id: string;
  name: string;
  storeName: string;
  note: string;
}

export interface FooterLinkItem {
  label: string;
  href?: string;
  modalKey?: InfoModalKey;
}

export type InfoModalKey =
  | 'blog'
  | 'careers'
  | 'privacy'
  | 'terms'
  | 'facebook'
  | 'instagram';

export const BRAND_INFO = {
  name: 'HYDROVA',
  tagline: 'Hydration, Reimagined.',
  footerDescription:
    'Thoughtfully designed reusable bottles for a more sustainable and stylish everyday lifestyle.',
  copyright: '© 2026 HYDROVA. All Rights Reserved.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Products', href: '#products' },
  { label: 'Gallery', href: '#product-gallery' },
  { label: 'Blog', modalKey: 'blog' },
  { label: 'About Us', href: '#awards' },
  { label: 'Contact Us', href: '#contact' },
];

export const HERO_CONTENT = {
  eyebrow: 'PREMIUM HYDRATION COLLECTION',
  heading: 'Hydration, Reimagined.',
  description:
    'Thoughtfully designed reusable bottles that combine timeless aesthetics, everyday functionality, and lasting durability.',
  ctaLabel: 'Discover Our Collection',
  ctaHref: '#products',
  image: '/images/hero/hydrova-hero.jpg',
  imageAlt:
    'Four HYDROVA insulated stainless steel bottles in sage green, warm cream, matte black, and brushed stainless steel arranged on travertine stone blocks.',
} as const;

export const FEATURES_SECTION = {
  heading: 'Designed for Everyday Living.',
  description:
    'Every detail is thoughtfully crafted to make everyday hydration more enjoyable.',
} as const;

export const PRODUCT_FEATURES: ProductFeature[] = [
  {
    id: 'colors',
    index: '01',
    title: 'Colors That Match Your Style',
    description:
      'Choose from a variety of carefully selected colors that reflect your personality.',
    image: '/images/products/feature-colors.jpg',
    imageAlt:
      'Five HYDROVA insulated bottles in forest green, sage, warm cream, clay terracotta, and matte black arranged on natural stone.',
  },
  {
    id: 'sizes',
    index: '02',
    title: 'The Perfect Size for You',
    description:
      'Find the right capacity for your daily routine, whether at work, outdoors, or on the move.',
    image: '/images/products/feature-sizes.jpg',
    imageAlt:
      'Three sage green HYDROVA reusable bottles shown side by side in compact, medium, and large daily capacities.',
  },
  {
    id: 'durability',
    index: '03',
    title: 'Built to Last',
    description:
      'Made with durable materials and designed to accompany your everyday activities.',
    image: '/images/products/feature-durability.jpg',
    imageAlt:
      'Close-up detail of a matte deep forest green HYDROVA bottle showing its double-wall brushed stainless steel neck and precision-machined cap.',
  },
  {
    id: 'warranty',
    index: '04',
    title: 'Quality You Can Trust',
    description:
      'Enjoy additional peace of mind with our one-year product warranty.',
    image: '/images/products/feature-warranty.jpg',
    imageAlt:
      'A matte cream HYDROVA stainless steel bottle presented beside an organic cotton carry pouch and rigid cream presentation box.',
  },
];

export const AWARDS_SECTION = {
  heading: 'Recognized for Excellence.',
  description:
    'Our commitment to quality and innovation continues to shape the way people experience everyday hydration.',
  illustrativeNote: 'Illustrative brand recognition showcase for HYDROVA concept.',
} as const;

export const BRAND_AWARDS: BrandAward[] = [
  {
    id: 'top-brand',
    title: 'Top Brand',
    period: '2024–2026',
    image: '/images/awards/award-top-brand.jpg',
    imageAlt:
      'Sculptural forest green and brushed champagne brass Top Brand award emblem resting on cream marble.',
  },
  {
    id: 'popular-brand',
    title: 'Popular Brand Award',
    period: '2024–2026',
    image: '/images/awards/award-popular-brand.jpg',
    imageAlt:
      'Circular brushed brass and ceramic Popular Brand Award medallion mounted on a deep forest green stone plinth.',
  },
  {
    id: 'top-innovation',
    title: 'Top Innovation',
    period: '2024–2026',
    image: '/images/awards/award-top-innovation.jpg',
    imageAlt:
      'Interlocking brushed stainless steel and smoked sage glass Top Innovation sculpture on warm travertine.',
  },
];

export const MARKETPLACE_SECTION = {
  heading: 'Find Your HYDROVA.',
  description:
    'Discover our collection through your favorite online marketplaces.',
} as const;

export const MARKETPLACE_CHANNELS: MarketplaceChannel[] = [
  {
    id: 'tokopedia',
    name: 'Tokopedia',
    storeName: 'HYDROVA Official Store on Tokopedia',
    note: 'Full color lineup, three daily capacities, and one-year warranty coverage.',
  },
  {
    id: 'bukalapak',
    name: 'Bukalapak',
    storeName: 'HYDROVA Official Store on Bukalapak',
    note: 'Everyday stainless steel collection with verified official warranty support.',
  },
  {
    id: 'shopee',
    name: 'Shopee',
    storeName: 'HYDROVA Official Store on Shopee',
    note: 'Complete bottle series, gift packaging options, and seasonal bundles.',
  },
  {
    id: 'lazada',
    name: 'Lazada',
    storeName: 'HYDROVA Official Store on Lazada',
    note: 'Insulated reusable bottles across all signature matte and brushed finishes.',
  },
  {
    id: 'blibli',
    name: 'Blibli',
    storeName: 'HYDROVA Official Store on Blibli',
    note: 'Curated core collection backed by our one-year product warranty.',
  },
];

export const INFO_MODALS: Record<InfoModalKey, ModalContent> = {
  blog: {
    eyebrow: 'HYDROVA JOURNAL',
    title: 'Stories Coming Soon',
    description:
      'Our editorial journal on material craft, daily hydration habits, and low-waste living is currently being prepared for launch.',
    details: [
      'Care guide for matte powder-coated stainless steel bottles',
      'Choosing the right capacity for commuting, work, and travel',
      'Inside the double-wall insulation process',
    ],
    actionLabel: 'Browse Product Features',
    actionHref: '#products',
  },
  careers: {
    eyebrow: 'CAREERS AT HYDROVA',
    title: 'Join Our Studio',
    description:
      'HYDROVA is a fictional brand concept created for a frontend evaluation. No open roles are currently listed.',
    details: [
      'Studio Location: Jakarta Selatan (Illustrative)',
      'General Inquiries: +62 21 5550 1840',
    ],
    actionLabel: 'View Contact Details',
    actionHref: '#contact',
  },
  privacy: {
    eyebrow: 'LEGAL',
    title: 'Privacy Policy',
    description:
      'This static showcase page does not collect, store, or share personal information, cookies, or tracking analytics.',
    details: [
      'No user accounts or form submissions are processed on this site',
      'All product imagery is served locally from the application bundle',
    ],
  },
  terms: {
    eyebrow: 'LEGAL',
    title: 'Terms and Conditions',
    description:
      'HYDROVA is a fictional reusable bottle brand created strictly for frontend design and engineering demonstration.',
    details: [
      'Product warranty statements and awards shown are illustrative brand copy',
      'Marketplace channels represent planned retail touchpoints with no live checkout',
    ],
  },
  facebook: {
    eyebrow: 'SOCIAL CHANNEL',
    title: 'HYDROVA on Facebook',
    description:
      'Connect with our fictional brand showcase handle for community stories and collection updates.',
    details: [
      'Page Handle: HYDROVA Official',
      'Illustrative social profile (no external account linked)',
    ],
  },
  instagram: {
    eyebrow: 'SOCIAL CHANNEL',
    title: 'HYDROVA on Instagram',
    description:
      'Follow our fictional brand showcase handle for studio photography and new colorway previews.',
    details: [
      'Profile Handle: @hydrova.official',
      'Illustrative social profile (no external account linked)',
    ],
  },
};

export const FOOTER_CONTACT = {
  heading: 'Contact',
  details: [
    { label: 'Address', value: 'Jl. Kemang Raya No. 48, HYDROVA Studio' },
    { label: 'City', value: 'Jakarta Selatan' },
    { label: 'Postal Code', value: '12730' },
    { label: 'Telephone', value: '+62 21 5550 1840', href: 'tel:+622155501840' },
    { label: 'Facebook', value: 'HYDROVA Official', modalKey: 'facebook' as InfoModalKey },
    { label: 'Instagram', value: '@hydrova.official', modalKey: 'instagram' as InfoModalKey },
  ],
} as const;

export const FOOTER_PRODUCTS: FooterLinkItem[] = [
  { label: 'Promo', href: '#marketplace' },
  { label: 'New Arrivals', href: '#top' },
  { label: 'Category 1', href: '#feature-colors' },
  { label: 'Category 2', href: '#feature-sizes' },
  { label: 'Category 3', href: '#feature-durability' },
];

export const FOOTER_COMPANY: FooterLinkItem[] = [
  { label: 'About Us', href: '#awards' },
  { label: 'Contact Us', href: '#contact' },
  { label: 'Careers', modalKey: 'careers' },
  { label: 'Gallery', href: '#product-gallery' },
  { label: 'Blog', modalKey: 'blog' },
  { label: 'Privacy Policy', modalKey: 'privacy' },
  { label: 'Terms and Conditions', modalKey: 'terms' },
];
