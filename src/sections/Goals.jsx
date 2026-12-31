import { Compass, Sparkles } from 'lucide-react';
import { FUTURE_GOALS, INTERESTS } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function Goals() {
  return (
    <section
      id="goals"
      className="section goals-section"
      aria-labelledby="goals-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <div className="section-index-col">
            <span className="section-index">07 / Direction</span>
          </div>
          <div className="section-title-col">
            <Reveal>
              <h2 id="goals-heading" className="section-title">
                Curious about <em className="serif-italic">what&rsquo;s next.</em>
              </h2>
            </Reveal>
          </div>
        </div>

        <div className="goals-grid">
          <Reveal className="goals-column" delay={1}>
            <div className="goals-col-header">
              <Sparkles size={18} aria-hidden="true" />
              <h3 className="goals-col-title">Areas of Interest</h3>
            </div>
            <p className="goals-col-intro">
              Topics I genuinely enjoy studying, experimenting with, and reading
              about alongside my BCA coursework.
            </p>
            <ul className="interests-list">
              {INTERESTS.map((interest) => (
                <li key={interest} className="interest-chip">
                  {interest}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="goals-column goals-column-accent" delay={2}>
            <div className="goals-col-header">
              <Compass size={18} aria-hidden="true" />
              <h3 className="goals-col-title">Future Ambitions</h3>
            </div>
            <p className="goals-col-intro">
              Goals I am actively working toward &mdash; presented honestly as
              direction rather than completed milestones.
            </p>
            <ol className="ambitions-list">
              {FUTURE_GOALS.map((goal) => (
                <li key={goal} className="ambition-item">
                  {goal}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
