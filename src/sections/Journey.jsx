import { useState } from 'react';
import { Award, CheckCircle2 } from 'lucide-react';
import {
  LEARNING_MILESTONE,
  LEARNING_STATES,
  SKILL_CATEGORIES,
} from '../data/portfolio';
import { Reveal } from '../components/Reveal';

const STATE_LABEL = {
  learned: 'Learned & Practiced',
  building: 'Currently Building With',
  exploring: 'Exploring Next',
};

export function Journey() {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <section
      id="journey"
      className="section journey-section"
      aria-labelledby="journey-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <div className="section-index-col">
            <span className="section-index">03 / Journey</span>
          </div>
          <div className="section-title-col">
            <Reveal>
              <h2 id="journey-heading" className="section-title">
                Learning. Building. <em className="serif-italic">Improving.</em>
              </h2>
              <p className="section-subtitle">
                An honest snapshot of my technical foundation &mdash; organized by
                what I have practiced, what I actively build with, and what
                I&rsquo;m exploring next.
              </p>
            </Reveal>
          </div>
        </div>

        {/* Featured Completed Milestone */}
        <Reveal className="milestone-banner" delay={1}>
          <div className="milestone-meta">
            <span className="milestone-icon-wrap" aria-hidden="true">
              <Award size={20} />
            </span>
            <div>
              <span className="milestone-eyebrow">Completed Learning Milestone</span>
              <h3 className="milestone-title">
                {LEARNING_MILESTONE.provider} &mdash; {LEARNING_MILESTONE.title}
              </h3>
            </div>
          </div>
          <div className="milestone-status-col">
            <span className="status-pill status-pill-forest">
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>{LEARNING_MILESTONE.status}</span>
            </span>
          </div>
          <div className="milestone-body">
            <p className="milestone-summary">{LEARNING_MILESTONE.summary}</p>
            <ul className="milestone-takeaways">
              {LEARNING_MILESTONE.takeaways.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Interactive Technology Explorer */}
        <div className="journey-controls">
          <div className="filter-tablist" role="tablist" aria-label="Filter technologies by learning stage">
            {LEARNING_STATES.map((state) => {
              const isSelected = activeFilter === state.id;
              return (
                <button
                  key={state.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`filter-tab ${isSelected ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter(state.id)}
                >
                  {state.label}
                </button>
              );
            })}
          </div>

          <div className="state-legend" aria-label="Learning stage legend">
            <span className="legend-item">
              <span className="legend-dot dot-state-learned" aria-hidden="true" />
              Learned &amp; Practiced
            </span>
            <span className="legend-item">
              <span className="legend-dot dot-state-building" aria-hidden="true" />
              Currently Building With
            </span>
            <span className="legend-item">
              <span className="legend-dot dot-state-exploring" aria-hidden="true" />
              Exploring Next
            </span>
          </div>
        </div>

        <div className="skills-ledger">
          {SKILL_CATEGORIES.map((category) => {
            const visibleItems =
              activeFilter === 'all'
                ? category.items
                : category.items.filter((item) => item.state === activeFilter);

            if (visibleItems.length === 0) return null;

            return (
              <div key={category.id} className="skill-category-row">
                <div className="skill-category-head">
                  <span className="skill-cat-index">{category.index}</span>
                  <h3 className="skill-cat-title">{category.title}</h3>
                </div>
                <div className="skill-items-grid">
                  {visibleItems.map((item) => (
                    <article
                      key={item.name}
                      className={`skill-item state-${item.state}`}
                    >
                      <div className="skill-item-top">
                        <h4 className="skill-name">{item.name}</h4>
                        <span className={`state-badge badge-${item.state}`}>
                          {STATE_LABEL[item.state]}
                        </span>
                      </div>
                      <p className="skill-note">{item.note}</p>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
