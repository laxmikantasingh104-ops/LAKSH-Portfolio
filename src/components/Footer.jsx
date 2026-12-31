import { Link } from 'react-router-dom';
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { BrandMark } from './BrandMark';
import { SafeExternalLink } from './SafeExternalLink';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-block">
            <Link to="/" className="footer-brand-link" aria-label="LAKSH homepage">
              <BrandMark />
            </Link>
            <p className="footer-tagline">{SITE_CONFIG.tagline}</p>
            <p className="footer-credit">
              Designed &amp; Developed by {SITE_CONFIG.fullName}.
            </p>
          </div>

          <div className="footer-links-grid">
            <div>
              <h2 className="footer-col-title">Navigation</h2>
              <ul className="footer-link-list">
                {SITE_CONFIG.navItems.map((item) => (
                  <li key={item.id}>
                    <Link to={`/#${item.id}`} className="footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="footer-col-title">Connect</h2>
              <ul className="footer-link-list">
                <li>
                  <SafeExternalLink
                    href={SITE_CONFIG.social.github}
                    className="footer-link footer-link-icon"
                  >
                    <Github size={15} aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </SafeExternalLink>
                </li>
                <li>
                  <SafeExternalLink
                    href={SITE_CONFIG.social.linkedin}
                    className="footer-link footer-link-icon"
                  >
                    <Linkedin size={15} aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </SafeExternalLink>
                </li>
                {SITE_CONFIG.contactEmail ? (
                  <li>
                    <SafeExternalLink
                      href={`mailto:${SITE_CONFIG.contactEmail}`}
                      className="footer-link footer-link-icon"
                      newTab={false}
                    >
                      <Mail size={15} aria-hidden="true" />
                      <span>{SITE_CONFIG.contactEmail}</span>
                    </SafeExternalLink>
                  </li>
                ) : (
                  <li>
                    <span className="footer-link-muted">
                      Email configurable in deployment
                    </span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            &copy; {currentYear} {SITE_CONFIG.brandName} &middot; {SITE_CONFIG.fullName}
          </p>
          <p className="footer-meta">
            {SITE_CONFIG.education.location} &middot; Built with React, Vite &amp; semantic CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
