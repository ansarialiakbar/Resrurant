# Saffron & Ember — Reusable Multi-Cuisine Restaurant Website Demo

A premium, editorial, configurable restaurant website demo built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Motion (Framer Motion)**, **React Hook Form + Zod**, **Embla Carousel**, and **Lucide React**.

Designed to be showcased to multiple restaurant owners — vegetarian, non-vegetarian, multi-cuisine, fine dining, family restaurants, and cafés — and rebranded quickly from centralized config and data files without rewriting UI components.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

For a production build:

```bash
npm run build
npm run start
```

## Rebranding for a New Restaurant Client

All restaurant-specific information is centralized:

| File | What to Edit |
|---|---|
| `src/config/restaurant.config.ts` | Brand name, monogram, tagline, color palette, contact details, WhatsApp number, email, address, Google Maps URLs, opening hours, social links, hero & about copy, reservation disclaimer & time slots |
| `src/data/menu.ts` | Menu categories, dishes, INR prices, veg/non-veg dietary flags, badges (`bestseller`, `chef-special`, `spicy`, `new`), spice levels, pairing notes, and `isFeaturedSpecial` highlights |
| `src/data/experience.ts` | Dining experience pillars |
| `src/data/gallery.ts` | Categorized gallery images (`Food`, `Interiors`, `Dining`, `Occasions`) |
| `src/data/testimonials.ts` | Replace illustrative fictional demo reviews with verified client reviews before launch |
| `public/images/` | Drop client photography and update the matching paths in config/data files |

### Switching Theme Colors (e.g., Deep Forest Green)

Update `colors` inside `src/config/restaurant.config.ts` — every section, card, accent, and border reads from those CSS custom properties automatically:

```ts
colors: {
  background: "#0E1713",
  surface: "#14211B",
  surfaceElevated: "#1C2C25",
  foreground: "#F4EFE6",
  muted: "#B4BDB7",
  accent: "#C99A4E",
  accentHover: "#D9AE68",
  border: "rgba(244, 239, 230, 0.12)",
}
```

## Key Features

- **Sticky Transforming Navbar** with active section tracking and responsive slide-over mobile menu drawer
- **Editorial Hero Section** with subtle scroll-linked parallax and reduced-motion support
- **About & Chef Spotlight** with story, highlights, interior photography, and executive chef feature
- **Interactive Menu** with 9 categories, FSSAI-style Veg/Non-Veg indicators, Veg-Only / Non-Veg-Only quick filters, live search, and smooth animated filtering
- **Chef’s Specials** alternating editorial showcase with suggested pairings
- **Dining Experience** 6-pillar architectural grid
- **Filterable Gallery & Lightbox** with keyboard support (`Escape`, `←`, `→`)
- **Table Reservation Form** validated with React Hook Form + Zod, generating a prefilled WhatsApp enquiry with a clear pending-confirmation disclaimer
- **Customer Testimonials Carousel** powered by Embla Carousel (clearly marked as fictional demo content)
- **Contact & Location** with configurable Google Maps embed, opening hours, social links, and WhatsApp chat CTA
- **SEO & Accessibility**: semantic HTML, skip link, Open Graph metadata, `sitemap.ts`, `robots.ts`, `prefers-reduced-motion` support
