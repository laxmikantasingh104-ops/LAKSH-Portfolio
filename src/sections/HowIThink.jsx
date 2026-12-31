import { useState } from 'react';
import { SDLC_STEPS, ENGINEERING_PILLARS } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function HowIThink() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = SDLC_STEPS[activeIndex] || SDLC_STEPS[0];

  return (
    <section
      id="process"
      className="section process-section"
      aria-labelledby="process-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <div className="section-index-col">
            <span className="section-index">05 / Approach</span>
          </div>
          <div className="section-title-col">
            <Reveal>
              <h2 id="process-heading" className="section-title">
                From problems to <em className="serif-italic">solutions.</em>
              </h2>
              <p className="section-subtitle">
                Writing code is only one step in engineering software. Here is the
                lifecycle I follow when turning an idea into a functional
                application.
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal className="sdlc-workbench" delay={1}>
          <div className="sdlc-steps-list" role="tablist" aria-label="Software development lifecycle steps">
            {SDLC_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`sdlc-step-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveIndex(index)}
                >
                  <span className="sdlc-num">{step.number}</span>
                  <span className="sdlc-label">{step.title}</span>
                </button>
              );
            })}
          </div>

          <div className="sdlc-detail-panel" role="tabpanel" aria-live="polite">
            <div className="sdlc-detail-top">
              <span className="sdlc-detail-index">STEP {currentStep.number} OF 09</span>
              <div className="sdlc-progress-bars" aria-hidden="true">
                {SDLC_STEPS.map((step, index) => (
                  <span
                    key={step.number}
                    className={`sdlc-bar ${index <= activeIndex ? 'is-filled' : ''}`}
                  />
                ))}
              </div>
            </div>
            <h3 className="sdlc-detail-title">{currentStep.title}</h3>
            <p className="sdlc-detail-text">{currentStep.detail}</p>
            <div className="sdlc-nav-controls">
              <button
                type="button"
                className="btn-link"
                disabled={activeIndex === 0}
                onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              >
                &larr; Previous Step
              </button>
              <button
                type="button"
                className="btn-link"
                disabled={activeIndex === SDLC_STEPS.length - 1}
                onClick={() =>
                  setActiveIndex((prev) => Math.min(SDLC_STEPS.length - 1, prev + 1))
                }
              >
                Next Step &rarr;
              </button>
            </div>
          </div>
        </Reveal>

        <div className="pillars-grid">
          {ENGINEERING_PILLARS.map((pillar, idx) => (
            <Reveal key={pillar.label} className="pillar-item" delay={(idx % 3)}>
              <h3 className="pillar-title">{pillar.label}</h3>
              <p className="pillar-text">{pillar.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
