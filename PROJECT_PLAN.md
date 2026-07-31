# Ember Studio — Project Plan

## Vision

A premium multi-page website for **Ember Studio**, a boutique web design and development studio. The site must feel intentionally crafted — editorial, cinematic, and trustworthy — comparable to brands like Aesop, Linear, and Represent.

---

## Sitemap

```
/                     Home
/services             Services
/work                 Portfolio index
/work/[slug]          Case study detail
/about                About the studio
/process              Process & workflow
/pricing              Packages & custom projects
/contact              Inquiry & consultation
```

---

## Design System

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `ink` | `#0A0A0A` | Primary background, text on light |
| `charcoal` | `#141414` | Secondary surfaces |
| `graphite` | `#2A2A2A` | Borders, dividers |
| `stone` | `#8A8780` | Secondary text |
| `sand` | `#C8C2B8` | Tertiary text, labels |
| `cream` | `#F5F2EC` | Light background |
| `ivory` | `#FAF8F5` | Page background (light mode sections) |
| `ember` | `#A8896A` | Accent — warm, restrained gold |
| `ember-muted` | `#7A6550` | Accent on light backgrounds |

No bright gradients. Surfaces use solid tones with subtle grain texture overlays.

### Typography

| Role | Font | Weight | Tracking |
|------|------|--------|----------|
| Display | Cormorant Garamond | 300–400 | -0.02em |
| Body | DM Sans | 400–500 | 0 |
| Label | DM Sans | 500 | 0.12em (uppercase) |

**Scale (fluid clamp)**

- Display XL: `clamp(3.25rem, 7vw, 6.5rem)` — Hero headlines
- Display LG: `clamp(2.25rem, 4.5vw, 4rem)` — Section titles
- Display MD: `clamp(1.75rem, 3vw, 2.75rem)` — Subsections
- Body LG: `1.125rem / 1.7` — Lead paragraphs
- Body: `1rem / 1.65` — Standard copy
- Caption: `0.75rem / 1.5` — Labels, metadata

### Spacing

8px base grid. Section padding: `clamp(5rem, 12vh, 10rem)` vertical. Max content width: `1400px`. Editorial margins: `clamp(1.5rem, 5vw, 4rem)`.

### Motion Principles

- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` — Apple-style deceleration
- **Duration:** 0.5s (micro), 0.8s (reveal), 1.2s (hero)
- **Scroll reveals:** opacity + translateY(32px), stagger 0.08s
- **Hover:** scale 1.02 on cards, underline reveals on links
- **Page transitions:** fade + subtle Y shift (8px)
- **No:** bounce, elastic, parallax overload, neon glow

---

## Component Library

### Layout
- `SiteHeader` — Fixed nav, scroll-aware background
- `SiteFooter` — Minimal, editorial
- `PageTransition` — Route change wrapper
- `SmoothScroll` — Lenis provider
- `Container` — Max-width wrapper
- `Section` — Vertical rhythm + optional label

### Typography
- `DisplayHeading`
- `SectionLabel`
- `LeadText`
- `BodyText`

### UI
- `Button` — Primary, secondary, ghost variants
- `LinkArrow` — Animated arrow link
- `Divider`
- `GrainOverlay` — Subtle texture

### Content
- `ProjectCard` — Portfolio preview
- `ServiceCard` — Service listing
- `ProcessStep` — Numbered step
- `TestimonialCard`
- `PricingTier`
- `ContactForm`
- `CaseStudyHero`
- `MetricBlock`
- `ImageReveal` — Clip-path reveal animation

### Motion
- `Reveal` — Scroll-triggered fade-up
- `RevealGroup` — Staggered children
- `TextReveal` — Line-by-line headline
- `ParallaxImage` — Subtle scroll parallax

---

## Folder Structure

```
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx                    # Home
│   ├── globals.css
│   ├── services/page.tsx
│   ├── work/
│   │   ├── page.tsx
│   │   └── [slug]/page.tsx
│   ├── about/page.tsx
│   ├── process/page.tsx
│   ├── pricing/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── layout/
│   ├── ui/
│   ├── sections/
│   └── motion/
├── data/
│   ├── projects.ts
│   ├── services.ts
│   ├── testimonials.ts
│   ├── process.ts
│   └── pricing.ts
├── lib/
│   ├── utils.ts
│   └── animations.ts
└── types/
    └── index.ts
```

---

## Page Specifications

### Home
Hero → Selected Work → Services Preview → Process Preview → Testimonials → Final CTA

### Services
7 services with detailed descriptions, approach, and deliverables

### Work
Grid of 6 case studies linking to detail pages

### Case Studies
Full narrative: Challenge, Solution, Outcome, Metrics, visual gallery

### About
Studio story, philosophy, standards, team ethos

### Process
7-step workflow with visual storytelling

### Pricing
3 tiers + custom option, quality-focused copy

### Contact
Form, email, consultation CTA

---

## Technical Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS v4**
- **Framer Motion** — animations
- **Lenis** — smooth scroll
- **next/font** — optimized typography

---

## Build Order

1. Foundation (design tokens, fonts, layout shell)
2. Shared components
3. Data layer
4. Home page
5. Inner pages
6. Case study templates
7. Polish & build verification
