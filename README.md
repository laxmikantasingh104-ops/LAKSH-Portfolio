# LAKSH — Personal Developer Portfolio

Personal developer portfolio for **Laxmikanta Singh** (`LAKSH`) — an aspiring full-stack developer and BCA student at C.V. Raman Global University, Odisha, India (expected graduation: 2027).

> *"Building with purpose. Learning without limits."*

## Overview

Designed with an editorial, Swiss-inspired aesthetic built around warm ivory (`#F6F3EC`), deep ink navy (`#17202A`), subtle cream (`#EFEAE0`), muted terracotta (`#B6543A`), and forest green (`#244F3E`). Prioritizes truthful storytelling, custom architectural visuals, strict static security, accessibility, and lean production performance.

## Sections & Features

- **Home / Hero**: Identity headline, interactive full-stack architecture blueprint, and primary actions (`Explore My Work`, `Download Resume`, `Let's Connect`).
- **About Me**: Authentic narrative, personal philosophy pull quote, and education ledger.
- **Learning Journey**: Highlights completed **CodeWithHarry — Sigma Web Development Series** milestone and provides an interactive technology explorer grouped by stage (*Learned & Practiced*, *Currently Building With*, *Exploring Next*).
- **Selected Projects**: Three visually distinct editorial bands and dedicated case study routes (`/projects/:slug`):
  - **CareerConnect** — Verified public full-stack job portal (React, Vite, Node.js, Express.js, MongoDB, JWT, Helmet, Multer) with documented API route table.
  - **NearBite** — Local food discovery web application (V1 completed; source code publicly available on GitHub; production deployment pending).
- **How I Think**: Interactive 9-step software development lifecycle workbench and engineering pillars.
- **Principles Behind What I Build**: Numbered editorial list of 6 core engineering principles.
- **Interests & Future Goals**: Honest distinction between active areas of curiosity and forward-looking ambitions.
- **Contact**: Verified LinkedIn and GitHub profiles, configurable public email (`VITE_CONTACT_EMAIL`), and safe resume PDF download check with accessible fallback modal.
- **Custom 404 Page**: Clean recovery page for unknown routes.

## Technology Stack

- **Frontend**: React 19, Vite 6, React Router v7, JavaScript (ES2022+)
- **Styling**: Custom CSS3 with CSS custom properties, Grid, and Flexbox
- **Typography**: Self-hosted Latin subsets via `@fontsource/newsreader`, `@fontsource/space-grotesk`, and `@fontsource/inter`
- **Icons**: Lucide React
- **Motion**: CSS transitions + `IntersectionObserver` with `prefers-reduced-motion` support
- **Linting**: ESLint 9
- **Deployment Target**: Vercel (`vercel.json`)

## Local Setup (Windows Command Prompt)

### Prerequisites

- Node.js (tested on `v24.10.0`)
- npm (tested on `11.6.1`)
- Git (optional, for version control and deployment)

### Commands

```cmd
cd C:\Portfolio-Projects\LAKSH-Portfolio
npm install
npm run dev
```

Open the local URL displayed by Vite (default `http://localhost:5173`).

### Production Build & Local Preview

```cmd
npm run lint
npm run build
npm run preview
```

### Security Audit

```cmd
npm audit
```

## Optional Public Configuration

Copy `.env.example` to `.env.local` if you want to enable a verified public email address:

```env
VITE_CONTACT_EMAIL=you@yourdomain.com
```

> **Security reminder**: All `VITE_*` variables are embedded in the public browser bundle. Never store API keys, tokens, or passwords in `VITE_*` variables.

To enable the **Download Resume** button, place your verified PDF at `public/resume/Laxmikanta-Singh-Resume.pdf` and rebuild.

## Documentation Index

- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — Folder layout, routing map, and design system architecture.
- [`SECURITY.md`](./SECURITY.md) — CSP, HTTP headers, XSS prevention, secret hygiene, and dependency policy.
- [`DEPLOYMENT.md`](./DEPLOYMENT.md) — GitHub push, Vercel deployment, Netlify alternative, and post-deploy verification.
- [`TESTING.md`](./TESTING.md) — Lint, build, audit, browser QA, and Lighthouse test records.

## Maintenance

- Keep project statuses aligned with actual repository visibility and features.
- Re-run `npm audit`, `npm run lint`, and `npm run build` before publishing updates.
- Replace `public/sitemap.xml` and `public/robots.txt` domain placeholders after assigning a final live domain.

## License & Attribution

Designed & Developed by **Laxmikanta Singh** (`LAKSH`).
