# AGENTS.md

This document describes the architecture and conventions for the Leptis Groups website — a corporate marketing site for a UAE-based multi-sector enterprise.

## Project Overview

A full-featured marketing website for Leptis Groups, built with TanStack Start and deployed on Netlify. The site covers six business verticals: logistics, trading, retail, fresh markets, hospitality, and project development.

### Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS animations |
| Language | TypeScript 5.7 |
| Deployment | Netlify |

## Directory Structure

```
├── public/
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── Navbar.tsx              # Fixed navbar, transparent on hero, scrolled glass effect
│   │   ├── Footer.tsx              # Site footer with nav columns, newsletter, socials
│   │   ├── ScrollProgress.tsx      # Reading progress bar at top of viewport
│   │   ├── HeroSection.tsx         # Full-screen hero with animated content
│   │   ├── StatsSection.tsx        # 4-stat row (floats above hero bottom)
│   │   ├── OurBrands.tsx           # Auto-scrolling brand marquee
│   │   ├── HomeAboutSection.tsx    # About snippet with image
│   │   ├── ServicesSection.tsx     # 6-service grid
│   │   ├── ProjectsPreview.tsx     # Masonry-style project image gallery
│   │   ├── ConsultSection.tsx      # Dark CTA section with consultation pitch
│   │   ├── OurTeam.tsx             # Team divisions overview
│   │   └── TestimonialsSection.tsx # Client testimonial cards
│   ├── routes/
│   │   ├── __root.tsx              # Root layout: Navbar, Footer, ScrollProgress, Google Fonts
│   │   ├── index.tsx               # Home page (all homepage components)
│   │   ├── about/index.tsx         # About page with timeline
│   │   ├── projects/index.tsx      # Projects portfolio grid
│   │   ├── offers/index.tsx        # Services/offerings detail page
│   │   ├── careers/index.tsx       # Job openings + culture
│   │   └── contact/index.tsx       # Contact form + office locations
│   ├── router.tsx
│   └── styles.css                  # Global styles, animations, component utilities
├── netlify.toml
├── vite.config.ts
└── package.json
```

## Brand Identity

- **Primary Blue**: `#194a9a` / Dark Blue: `#0f2e62`
- **Accent Red**: `#e30613`
- **Gold**: `#d4a843`
- **Fonts**: Inter (body), Playfair Display (headings — class `font-display`)

## CSS Architecture (`src/styles.css`)

All reusable visual patterns are defined as CSS classes:

| Class | Usage |
|-------|-------|
| `.btn-primary` | Red CTA button with hover lift |
| `.btn-outline` | Ghost button |
| `.btn-blue` | Blue button |
| `.section-label` | Small pill label above section headings |
| `.service-card` | White card with bottom border reveal on hover |
| `.stat-card` | Stat box with top gradient line |
| `.glass` / `.glass-dark` | Frosted glass panels |
| `.gradient-text` | Blue-to-red text gradient |
| `.animate-fade-up` etc. | Pre-defined keyframe animations |
| `.section-py` | Standard section vertical padding |

## Key Conventions

- All routes under `src/routes/` use TanStack file-based routing
- Pages include a hero section with wave SVG divider at the bottom
- Every section uses `container mx-auto px-6 lg:px-10` for consistent gutters
- Images use Unsplash CDN URLs (replace with actual brand assets in production)
- No in-page JavaScript state for filtering — filter buttons are decorative placeholders
- The Navbar is transparent over the hero and switches to a white glass style on scroll
