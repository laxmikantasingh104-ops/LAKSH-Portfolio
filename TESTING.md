# Testing & Quality Assurance — LAKSH Portfolio

All results recorded below are actual outputs from running checks against this repository and its production `dist/` build on **2026-12-26**.

## 1. Environment

- OS: Windows
- Node.js: `v24.10.0`
- npm: `11.6.1`
- Browser verification: Headless Chromium / built-in browser automation against `http://127.0.0.1:4173` serving `dist/` with the HTTP security headers from `vercel.json` (minus `upgrade-insecure-requests` for local HTTP testing).

## 2. Static Analysis & Production Build

| Check | Command | Result |
|---|---|---|
| ESLint | `npm run lint` | **PASS** — `0` errors, `0` warnings |
| Production Build | `npm run build` | **PASS** — Built cleanly in `3.52s` |
| Dependency Audit | `npm audit --audit-level=low` | **PASS** — `0` vulnerabilities |
| Unsafe Pattern Scan | `Select-String` on `src/` & `index.html` | **PASS** — `0` matches for `dangerouslySetInnerHTML`, `innerHTML`, `eval(`, `new Function`, or inline `style={` |

### Production Bundle Breakdown (`dist/`)

- `index.html`: `4.09 kB` (`1.45 kB` gzip)
- `assets/index-*.css`: `46.78 kB` (`8.06 kB` gzip) — includes `@fontsource` Latin font-face rules
- `assets/icons-*.js`: `14.09 kB` (`3.39 kB` gzip)
- `assets/index-*.js`: `60.15 kB` (`16.74 kB` gzip)
- `assets/vendor-*.js`: `261.96 kB` (`83.09 kB` gzip)
- Source maps: Disabled (`sourcemap: false`)

## 3. Lighthouse Production Audits

Run via `npx lighthouse http://127.0.0.1:4173` against the un-compressed local Node static preview server (production Vercel hosting additionally serves Brotli/gzip compression).

### Mobile

| Category | Score |
|---|---|
| Performance | **100** |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |

Core Web Vitals (Mobile):
- First Contentful Paint (FCP): `1.1 s`
- Largest Contentful Paint (LCP): `1.1 s`
- Total Blocking Time (TBT): `40 ms`
- Cumulative Layout Shift (CLS): `0`
- Speed Index: `1.1 s`

### Desktop (`--preset=desktop`)

| Category | Score |
|---|---|
| Performance | **99** |
| Accessibility | **100** |
| Best Practices | **100** |
| SEO | **100** |

Core Web Vitals (Desktop):
- First Contentful Paint (FCP): `0.3 s`
- Largest Contentful Paint (LCP): `0.9 s`
- Total Blocking Time (TBT): `0 ms`
- Cumulative Layout Shift (CLS): `0.006`
- Speed Index: `0.3 s`
- `errors-in-console`: **PASS** (`1`)

## 4. Browser Functional, CSP & Responsive Verification

### Console & Strict CSP Verification
- Observed header: `default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'`
- Console errors: `0`
- Page errors: `0`
- CSP violations: `0`
- Initial homepage network requests: `13/13` succeeded (`0` failed).
- Resume `HEAD` check: Returned expected `404` when no PDF is placed in `public/resume/`, triggering the accessible Resume Availability modal cleanly instead of a broken download.

### Interactive Controls Verified
- Hero architecture blueprint node switching (**Security Baseline**, **AI & Automation**): **PASS** (`aria-pressed` and readout updated).
- Learning Journey stage filter tabs (**All Technologies**: `16` items → **Currently Building With**: `6` → **Exploring / Next to Learn**: `2` → **All**: `16`): **PASS**.
- How I Think SDLC workbench (**Step 01** → **Next Step →** **Step 02**): **PASS**.
- Resume Availability modal open, `Escape` key close, and close button: **PASS**.

### Routes & SPA Rewrite Verified
- `/` (full 8-section homepage): **PASS**
- `/projects/careerconnect` (direct link + browser reload + 10-row Verified API Surface table + Prev/Next links): **PASS**
- `/projects/nearbite` (honest status + abstract discovery schematic): **PASS**
- `/does-not-exist` (custom 404 page with recovery links): **PASS**

### Responsive Overflow Check
| Viewport | Result |
|---|---|
| `1440 × 900` (Desktop) | **PASS** — `0` horizontal overflow |
| `768 × 1024` (Tablet) | **PASS** — `0` horizontal overflow, hamburger header active |
| `390 × 844` (Mobile) | **PASS** — `0` horizontal overflow, mobile menu drawer open/close verified |
| `360 × 800` (Narrow Mobile) | **PASS** — `0` horizontal overflow, clean wrapping |

## 5. What Was Not Tested Here (Requires Deployment)

- Live production HTTPS certificate and `upgrade-insecure-requests` header (requires deployed domain on Vercel/Netlify).
- Live `sitemap.xml` and canonical URL validation (requires final production domain).
- Real PDF resume download flow (requires placing `Laxmikanta-Singh-Resume.pdf` in `public/resume/`).
- Configured `mailto:` link and copy-email action (requires setting `VITE_CONTACT_EMAIL` to a verified address).
