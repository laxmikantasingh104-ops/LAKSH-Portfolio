import { ArrowDownRight, ArrowRight, Download } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { HeroBlueprint } from '../components/HeroBlueprint';

export function Hero({ onResumeClick }) {
  function scrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  }

  return (
    <section id="home" className="hero-section" aria-labelledby="hero-heading">
      <div className="container">
        <div className="hero-meta-bar hero-animate hero-delay-0">
          <span className="eyebrow-tag">
            <span className="status-dot" aria-hidden="true" />
            Portfolio &middot; {SITE_CONFIG.brandName}
          </span>
          <span className="hero-location">
            {SITE_CONFIG.education.location} &middot; BCA &rsquo;{SITE_CONFIG.education.expectedGraduation.slice(-2)}
          </span>
        </div>

        <div className="hero-grid">
          <div className="hero-content">
            <div className="hero-identity hero-animate hero-delay-1">
              <p className="hero-name">{SITE_CONFIG.fullName}</p>
              <p className="hero-role">
                {SITE_CONFIG.roleTitle} <span className="role-sep" aria-hidden="true">|</span>{' '}
                {SITE_CONFIG.secondaryRole}
              </p>
            </div>

            <h1 id="hero-heading" className="hero-headline hero-animate hero-delay-2">
              Turning ideas into <em className="headline-italic">functional digital</em>{' '}
              experiences.
            </h1>

            <p className="hero-description hero-animate hero-delay-3">
              I&rsquo;m Laxmikanta Singh, a BCA student passionate about full-stack
              development, software engineering and artificial intelligence. I enjoy
              understanding real-world problems, exploring technologies and turning
              ideas into functional applications.
            </p>

            <div className="hero-actions hero-animate hero-delay-3">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => scrollTo('projects')}
              >
                <span>Explore My Work</span>
                <ArrowDownRight size={17} aria-hidden="true" />
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={onResumeClick}
              >
                <Download size={16} aria-hidden="true" />
                <span>Download Resume</span>
              </button>

              <button
                type="button"
                className="btn-link"
                onClick={() => scrollTo('contact')}
              >
                <span>Let&rsquo;s Connect</span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="hero-visual hero-animate hero-delay-2">
            <HeroBlueprint />
          </div>
        </div>

        <div className="hero-footer-strip">
          <span className="strip-quote">&ldquo;{SITE_CONFIG.tagline}&rdquo;</span>
          <span className="strip-index">01 &mdash; 08</span>
        </div>
      </div>
    </section>
  );
}
