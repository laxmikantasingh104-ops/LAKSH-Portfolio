import { GraduationCap, MapPin, Calendar } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { Reveal } from '../components/Reveal';

export function About() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container">
        <div className="section-header-grid">
          <div className="section-index-col">
            <span className="section-index">02 / About</span>
          </div>
          <div className="section-title-col">
            <Reveal>
              <h2 id="about-heading" className="section-title">
                More than just <em className="serif-italic">writing code.</em>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="about-grid">
          <Reveal className="about-narrative" delay={1}>
            <p className="lead-paragraph">
              I&rsquo;m <strong>{SITE_CONFIG.fullName}</strong> &mdash; the person
              behind <strong>{SITE_CONFIG.brandName}</strong> &mdash; currently
              pursuing my Bachelor of Computer Applications (BCA) at C.V. Raman
              Global University in Odisha, India.
            </p>
            <p className="body-paragraph">
              What draws me to full-stack development isn&rsquo;t just syntax or
              tools; it&rsquo;s the complete bridge between an idea and a reliable
              product someone can actually use. I learn best by building &mdash;
              breaking down a problem, designing the interface, wiring APIs and
              databases, and refining what doesn&rsquo;t work yet.
            </p>
            <p className="body-paragraph">
              I&rsquo;m steadily developing a foundation in software engineering,
              system structure, application security, and problem-solving. My goal
              is to grow into a thoughtful, dependable software engineer who writes
              clean code and contributes to meaningful products.
            </p>
          </Reveal>

          <Reveal className="about-aside" delay={2}>
            <blockquote className="editorial-quote">
              <p>&ldquo;{SITE_CONFIG.tagline}&rdquo;</p>
              <footer>Personal philosophy &mdash; {SITE_CONFIG.brandName}</footer>
            </blockquote>

            <div className="education-ledger">
              <h3 className="ledger-heading">Education</h3>
              <dl className="ledger-list">
                <div className="ledger-row">
                  <dt>
                    <GraduationCap size={16} aria-hidden="true" />
                    <span>Degree</span>
                  </dt>
                  <dd>{SITE_CONFIG.education.degree}</dd>
                </div>
                <div className="ledger-row">
                  <dt>
                    <MapPin size={16} aria-hidden="true" />
                    <span>Institution</span>
                  </dt>
                  <dd>
                    {SITE_CONFIG.education.institution}, {SITE_CONFIG.education.location}
                  </dd>
                </div>
                <div className="ledger-row">
                  <dt>
                    <Calendar size={16} aria-hidden="true" />
                    <span>Graduation</span>
                  </dt>
                  <dd>Expected {SITE_CONFIG.education.expectedGraduation}</dd>
                </div>
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
