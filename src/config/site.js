/**
 * Public site configuration for LAKSH.
 *
 * SECURITY NOTE:
 * Vite inlines any variable prefixed with VITE_ into the public client bundle.
 * Only store intentionally public values here (never secrets, tokens, or API keys).
 */

const rawEmail = (import.meta.env.VITE_CONTACT_EMAIL || '').trim();
const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(rawEmail);

export const SITE_CONFIG = Object.freeze({
  brandName: 'LAKSH',
  fullName: 'Laxmikanta Singh',
  roleTitle: 'Aspiring Full-Stack Developer',
  secondaryRole: 'Software Engineering Enthusiast',
  tagline: 'Building with purpose. Learning without limits.',
  primaryHeadline: 'Turning ideas into functional digital experiences.',
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'C.V. Raman Global University',
    location: 'Odisha, India',
    expectedGraduation: '2027',
  },
  social: {
    github: 'https://github.com/laxmikantasingh104-ops',
    linkedin: 'https://www.linkedin.com/in/laxmikanta-singh-b69550301/',
  },
  contactEmail: isValidEmail ? rawEmail : '',
  resumePath: '/resume/Laxmikanta-Singh-Resume.pdf',
  resumeFilename: 'Laxmikanta-Singh-Resume.pdf',
  navItems: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'journey', label: 'Journey' },
    { id: 'projects', label: 'Projects' },
    { id: 'principles', label: 'Principles' },
    { id: 'contact', label: 'Contact' },
  ],
});

/**
 * Validates that an external URL uses an allowed scheme before rendering it as an href.
 */
export function getSafeExternalUrl(url) {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('mailto:')) {
    const address = trimmed.slice('mailto:'.length).trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address) ? `mailto:${address}` : null;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}
