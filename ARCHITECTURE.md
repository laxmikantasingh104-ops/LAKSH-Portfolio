# Architecture — LAKSH Portfolio

This document describes the actual architecture of the **LAKSH** personal developer portfolio for Laxmikanta Singh.

## 1. Architectural Approach

The application is intentionally built as a **lightweight, static React + Vite frontend** with no backend server, no database, and no unnecessary authentication layer. Because this is a public-facing developer portfolio, static hosting minimizes attack surface, operational cost, latency, and maintenance complexity.

## 2. Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Framework | React 19 | Component-based UI architecture |
| Build Tool | Vite 6 | Development server, bundling, tree-shaking, chunk splitting |
| Routing | React Router v7 | Client-side routes (`/`, `/projects/:slug`, `*` 404) |
| Icons | Lucide React | Accessible, crisp SVG icons |
| Typography | `@fontsource/newsreader`, `@fontsource/space-grotesk`, `@fontsource/inter` | Self-hosted fonts (zero external font CDN requests) |
| Styling | Custom CSS3 + CSS custom properties | Design tokens, Grid/Flexbox layouts, zero runtime CSS-in-JS |
| Motion | CSS transitions + `IntersectionObserver` | Scroll reveals with `prefers-reduced-motion` support |
| Linting | ESLint 9 (`@eslint/js`, `react-hooks`, `react-refresh`) | Static analysis and code quality checks |
| Hosting Target | Vercel (primary) | Static hosting, HTTPS, clean SPA rewrites, security headers |

## 3. Folder Structure

```text
LAKSH-Portfolio/
├── public/
│   ├── resume/
│   │   └── README.txt          # Drop Laxmikanta-Singh-Resume.pdf here
│   ├── favicon.svg             # Minimal LS monogram favicon
│   ├── og-image.svg            # Social sharing preview card
│   ├── robots.txt              # Search crawler directives
│   ├── site.webmanifest        # Web app manifest
│   └── sitemap.xml             # Route sitemap (domain placeholder until launch)
├── src/
│   ├── components/
│   │   ├── BrandMark.jsx       # LS monogram + LAKSH wordmark
│   │   ├── Footer.jsx          # Site footer with dynamic year & safe links
│   │   ├── HeroBlueprint.jsx   # Interactive architectural workflow diagram
│   │   ├── Navbar.jsx          # Sticky nav, active section tracking, mobile drawer
│   │   ├── ProjectVisuals.jsx  # Abstract illustrations for all three projects
│   │   ├── ResumeModal.jsx     # Accessible fallback dialog if resume PDF is absent
│   │   ├── Reveal.jsx          # IntersectionObserver reveal wrapper
│   │   └── SafeExternalLink.jsx# Scheme validation + rel="noopener noreferrer"
│   ├── config/
│   │   └── site.js             # Public identity, links, configurable email, URL guard
│   ├── data/
│   │   └── portfolio.js        # Structured factual content & verified CareerConnect API table
│   ├── hooks/
│   │   └── useReveal.js        # Reduced-motion-aware IntersectionObserver hook
│   ├── pages/
│   │   ├── HomePage.jsx        # Complete 8-section editorial landing experience
│   │   ├── NotFoundPage.jsx    # Custom 404 route fallback
│   │   └── ProjectDetailPage.jsx # Dedicated case study view per project
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Goals.jsx
│   │   ├── Hero.jsx
│   │   ├── HowIThink.jsx
│   │   ├── Journey.jsx
│   │   ├── Principles.jsx
│   │   └── Projects.jsx
│   ├── styles/
│   │   ├── base.css            # Reset, typography, buttons, pills, reveals, reduced motion
│   │   ├── layout.css          # Grid shell, sticky nav, footer, accessible modal
│   │   ├── projects.css        # Distinct project band aesthetics, case study, 404
│   │   ├── sections.css        # Hero blueprint, About, Journey, SDLC, Principles, Goals, Contact
│   │   └── tokens.css          # Color, typography, spacing, radius, and shadow tokens
│   ├── App.jsx                 # Router, skip link, safe resume check, modal state
│   └── main.jsx                # Self-hosted font imports + stylesheet cascade + root mount
├── .env.example                # Optional public build-time variable template
├── .gitignore
├── eslint.config.js
├── index.html                  # Metadata, Open Graph, JSON-LD Person & WebSite schemas
├── package.json
├── vercel.json                 # Production security headers, caching, SPA rewrites
└── vite.config.js              # Chunk splitting (`vendor`, `icons`), sourcemap disabled
```

## 4. Routing Map

| Route | Component | Behavior |
|---|---|---|
| `/` | `HomePage` | Full portfolio experience with smooth hash navigation |
| `/projects/careerconnect` | `ProjectDetailPage` | Verified full-stack job portal case study + API surface table |
| `/projects/nearbite` | `ProjectDetailPage` | Honest local discovery case study (undergoing improvements) |
| `*` | `NotFoundPage` | Custom editorial 404 page with navigation recovery |

`vercel.json` rewrites non-asset paths to `/index.html` so direct visits and browser refreshes on nested routes work properly.

## 5. Design System Principles

- **Color Palette**: Warm ivory canvas (`#F6F3EC`), subtle cream bands (`#EFEAE0`), deep ink navy text (`#17202A`), muted terracotta (`#B6543A` / `#8F3E28` for small text contrast), and forest green (`#244F3E`).
- **Typography**: Editorial serif (`Newsreader`) paired with geometric grotesk (`Space Grotesk`) and neutral UI sans (`Inter`).
- **Zero Inline Styles**: All component styling uses CSS classes and custom properties in external stylesheets to stay compatible with a strict `style-src 'self'` Content Security Policy.
- **No Unverified Claims**:  Portfolio data distinguishes verified repository details (CareerConnect) from ongoing/private work (NearBite).