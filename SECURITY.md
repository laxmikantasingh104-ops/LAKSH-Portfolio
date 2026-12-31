# Security Policy & Implementation — LAKSH Portfolio

## 1. Security Scope

This repository is a static, public-facing personal developer portfolio with:

- No user accounts or authentication flows.
- No server-side database.
- No exposed contact form backend or third-party email API key.
- No third-party analytics, cookies, or tracking scripts.

Reducing unnecessary backend surface area directly lowers risk.

## 2. HTTP Security Headers (`vercel.json`)

Production responses are configured with:

| Header | Configured Value | Purpose |
|---|---|---|
| `Content-Security-Policy` | `default-src 'self'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests` | Restricts asset loading and eliminates `'unsafe-inline'` and `'unsafe-eval'` |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains; preload` | Forces HTTPS connections on deployed domains |
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing |
| `X-Frame-Options` | `DENY` | Legacy clickjacking defense complementing `frame-ancestors 'none'` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits referrer leakage on cross-origin navigation |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()` | Disables unused browser hardware/privacy features |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isolates browsing context |

### Why No `'unsafe-inline'` Is Required

- Fonts are **self-hosted** through `@fontsource/*` rather than loaded from an external font CDN.
- Styling uses external compiled CSS files and class toggles (no React `style={{...}}` attributes and no runtime `<style>` tag injection).
- Scripts are bundled by Vite into external ES modules (`type="module"`).
- JSON-LD (`<script type="application/ld+json">`) is passive structured data and is not executed as JavaScript by browsers.

## 3. Cross-Site Scripting (XSS) & Safe Rendering

- `dangerouslySetInnerHTML`, `innerHTML`, `eval`, and `new Function` are **never used**.
- All rendered data flows through React's default escaping.
- External links pass through `getSafeExternalUrl()` inside `src/components/SafeExternalLink.jsx`, allowing only `https:`, `http:`, and validated `mailto:` schemes.
- External links opened in a new tab always enforce `rel="noopener noreferrer"`.

## 4. Secret & Environment Hygiene

- `.env` and `.env.*` are excluded via `.gitignore` (only `.env.example` is tracked).
- **Important**: Vite exposes every variable prefixed with `VITE_` inside the public JavaScript bundle. Only intentionally public values (`VITE_CONTACT_EMAIL`, `VITE_SITE_URL`) may ever be set. Never place API keys, tokens, or passwords in `VITE_` variables.
- Production source maps are disabled (`build.sourcemap: false` in `vite.config.js`).

## 5. Contact & Resume Safety

- No fake contact form is shipped without a verified backend. If a contact form is added later, it must use server-side validation, rate limiting, spam protection, length limits, safe error handling, and protected credentials.
- No unverified or fabricated email address is published. `VITE_CONTACT_EMAIL` defaults to empty until configured by the site owner.
- Resume downloads perform a `HEAD` request and check `content-type` for `pdf` before triggering download; missing files display an accessible modal rather than a broken 404 download.

## 6. Dependency Hygiene & Maintenance

- Keep dependencies minimal and actively maintained.
- Periodically run:
  ```cmd
  npm audit
  npm outdated
  ```
- Review advisories carefully before upgrading; avoid blindly running `npm audit fix --force`.

## 7. Reporting a Security Issue

If you identify a security issue with this repository or deployment, please reach out via the verified LinkedIn profile linked in the site header/footer (or via the configured public contact email once published). Do not submit sensitive secrets in public GitHub issues.
