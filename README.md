# HYDROVA: Responsive Product Landing Page (`gradin-recrutment`)

A responsive product landing page and company profile for **HYDROVA**, a fictional reusable stainless steel bottle brand created for the Gradin Frontend Developer technical assessment.

## Technology Stack

- **React 19** with functional components and TypeScript
- **Vite 6** build tooling and development server
- **TypeScript 5.8** with strict type checking
- **Tailwind CSS v4** (`@tailwindcss/vite`) with custom `@theme` design tokens
- **AOS** (`aos`) for scroll-reveal `fade-up` animations (`once: true`, disabled under `prefers-reduced-motion: reduce`)
- **Google Fonts** (`Playfair Display` and `Inter`)
- **Semantic HTML5** (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<address>`, `<footer>`) and inline SVG iconography

## Getting Started

### Prerequisites

- Node.js 20+ and npm 10+

### Installation

```bash
npm install
```

### Development Server

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```text
.
├── public/
│   └── images/
│       ├── awards/
│       │   ├── award-popular-brand.jpg
│       │   ├── award-top-brand.jpg
│       │   └── award-top-innovation.jpg
│       ├── hero/
│       │   └── hydrova-hero.jpg
│       └── products/
│           ├── feature-colors.jpg
│           ├── feature-durability.jpg
│           ├── feature-sizes.jpg
│           └── feature-warranty.jpg
├── src/
│   ├── components/
│   │   ├── AwardCard.tsx
│   │   ├── Awards.tsx
│   │   ├── FeatureCard.tsx
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   ├── Hero.tsx
│   │   ├── InfoModal.tsx
│   │   ├── Marketplace.tsx
│   │   └── ProductFeatures.tsx
│   ├── data/
│   │   └── siteContent.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Notes

- Interactive navigation is fully wired across desktop, tablet, and mobile: the phone navbar toggles an accessible dropdown menu (Escape and item-select close), in-page anchors scroll to `#top`, `#products`, `#product-gallery`, `#awards`, `#marketplace`, `#contact`, and `#feature-*`, and marketplace/secondary actions open an accessible `InfoModal` dialog without inventing external URLs.
- Brand details, studio address, and award recognitions are illustrative content for the fictional HYDROVA brand.
