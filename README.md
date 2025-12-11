# Affiliate Platform - Design System

A modern, responsive affiliate marketing platform built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

## Features

- 🎨 **Comprehensive Design System** - Reusable UI components (Button, Card, Badge, Stat, SectionHeading)
- 🌗 **Dark Mode Support** - Automatic theme switching based on user preferences
- 📱 **Fully Responsive** - Mobile-first design that works on all devices
- ✨ **Smooth Animations** - Powered by Framer Motion and CSS keyframes
- ⚡ **Performance Optimized** - Next.js Image optimization and font subsets
- 🎯 **Type-Safe** - Full TypeScript support throughout
- 🧩 **Modular Components** - Clean, reusable component architecture

## Design System

See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for comprehensive documentation on:
- UI component usage and API
- Theming and color system
- Animation variants
- Responsive breakpoints
- Best practices

## Getting Started

### Installation

```bash
npm install
```

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

### Build

Create a production build:

```bash
npm run build
npm start
```

## Project Structure

```
.
├── app/
│   ├── globals.css          # Global styles and theme variables
│   ├── layout.tsx           # Root layout with fonts
│   └── page.tsx             # Home page
├── components/
│   ├── ui/                  # UI primitives
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── stat.tsx
│   │   └── section-heading.tsx
│   ├── navbar.tsx           # Navigation component
│   ├── hero.tsx             # Hero section
│   ├── features.tsx         # Features grid
│   ├── stats.tsx            # Statistics section
│   ├── testimonials.tsx     # Testimonials grid
│   ├── cta.tsx              # Call-to-action section
│   └── footer.tsx           # Footer component
└── lib/
    ├── utils.ts             # Utility functions
    └── motion-variants.ts   # Animation variants
```

## Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 19
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Fonts**: Geist Sans & Geist Mono

## Landing Page Sections

1. **Navbar** - Fixed navigation with mobile menu
2. **Hero** - Eye-catching hero with CTAs and gradient text
3. **Stats** - Key metrics and achievements
4. **Features** - 6-item feature grid with icons
5. **Testimonials** - Customer testimonials in cards
6. **CTA** - Conversion-focused call-to-action
7. **Footer** - Comprehensive footer with links

## Customization

### Theming

Edit theme variables in `app/globals.css`:

```css
:root {
  --primary: #0070f3;
  --accent: #0070f3;
  /* ... more variables */
}
```

### Components

All components are in `components/` and use a consistent API pattern. Import and use them:

```tsx
import { Button, Card, Badge } from '@/components/ui';

<Button variant="primary" size="lg">
  Get Started
</Button>
```

## Responsive Design

The design system includes breakpoints for:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

All components are tested and optimized for these viewports.

## Performance

- ⚡ Next.js automatic code splitting
- 🖼️ Optimized image loading with next/image
- 📦 Tree-shakeable component exports
- 🎨 CSS-in-JS with zero runtime cost
- 🔤 Font subsetting for faster loads

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS v4](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion/)
- [Design System Docs](./DESIGN_SYSTEM.md)

## Deploy on Vercel

The easiest way to deploy is using [Vercel Platform](https://vercel.com/new):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/yourrepo)
