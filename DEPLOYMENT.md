# Deployment Guide — LAKSH Portfolio

This portfolio is a static React + Vite application designed for free, HTTPS-enabled static hosting on **Vercel** (primary configuration included in `vercel.json`) or **Netlify**.

## 1. Pre-Deployment Checklist

Before pushing to production, review these optional owner-specific items:

1. **Public Contact Email (Optional)**:
   Set `VITE_CONTACT_EMAIL` in your hosting platform's environment variables only after verifying your email address. Leave blank to keep email unpublished rather than exposing an unverified address.
2. **Resume PDF (Optional)**:
   Place your verified PDF resume at:
   ```text
   public/resume/Laxmikanta-Singh-Resume.pdf
   ```
   Then rebuild and redeploy. The **Download Resume** buttons automatically detect and download it.
3. **Final Production Domain & Canonical URL (After First Deploy)**:
   Once your hosting URL or custom domain is assigned:
   - Update `public/sitemap.xml` (replace `https://YOUR-PRODUCTION-DOMAIN`).
   - Uncomment and update the `Sitemap:` line in `public/robots.txt`.
   - Add `<link rel="canonical" href="https://your-domain/" />` inside `index.html`.
   - Update `og:url` / absolute `og:image` URL in `index.html` if desired for social crawlers.

## 2. Option A — Deploy to Vercel (Recommended)

This repository includes `vercel.json` configured with:

- Build command: `npm run build`
- Output directory: `dist`
- Clean SPA rewrites (so `/projects/careerconnect` and unknown routes work on refresh)
- Strict security headers (CSP, HSTS, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`)
- Long-term immutable cache headers for `/assets/*`

### Step 1: Initialize Git & Push to GitHub (Windows Command Prompt)

```cmd
cd C:\Portfolio-Projects\LAKSH-Portfolio
git init
git add .
git commit -m "Initial production-ready LAKSH portfolio"
git branch -M main
git remote add origin https://github.com/laxmikantasingh104-ops/<YOUR-REPO-NAME>.git
git push -u origin main
```

*(Create the empty GitHub repository first in your browser. Do not commit `.env` files — `.gitignore` already excludes them.)*

### Step 2: Import into Vercel

1. Sign in at `https://vercel.com` using your GitHub account.
2. Click **Add New → Project**.
3. Select the pushed portfolio repository.
4. Confirm settings (auto-detected from `vercel.json`):
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. *(Optional)* Under **Environment Variables**, add `VITE_CONTACT_EMAIL` if you want a public `mailto:` link enabled.
6. Click **Deploy**.

Vercel automatically provisions HTTPS / SSL on the generated `*.vercel.app` domain and any custom domain you connect later.

## 3. Option B — Deploy to Netlify (Alternative)

Do **not** keep conflicting config files alongside `vercel.json` unless you switch hosts. If deploying to Netlify instead:

1. Connect the GitHub repository in Netlify.
2. Build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
3. Add a `public/_redirects` file with:
   ```text
   /* /index.html 200
   ```
4. Add a `public/_headers` file mirroring the security and caching headers from `vercel.json`.

## 4. Post-Deployment Verification

After deployment finishes, manually verify on the live HTTPS URL:

- HTTPS padlock is valid with no mixed-content warnings.
- Root route `/` loads with all styles, self-hosted fonts, and icons.
- Direct visit / refresh works on /projects/careerconnect and /projects/nearbite.
- Unknown path (e.g. `/missing-page`) renders the custom 404 page.
- Browser DevTools **Console** shows zero errors and zero CSP violations.
- Response headers include `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`.
- External GitHub and LinkedIn links open in a new tab.
