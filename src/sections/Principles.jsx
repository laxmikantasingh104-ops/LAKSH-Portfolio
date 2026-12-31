import { PRINCIPLES } from '../data/portfolio';
import { Reveal } from '../components/Reveal';

export function Principles() {
  return (
    <section
      id="principles"
      className="section principles-section"
      aria-labelledby="principles-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <div className="section-index-col">
            <span className="section-index">06 / Principles</span>
          </div>
          <div className="section-title-col">
            <Reveal>
              <h2 id="principles-heading" className="section-title">
                Principles behind <em className="serif-italic">what I build.</em>
              </h2>
              <p className="section-subtitle">
                Standards I aim to practice consistently as I grow from student
                projects toward production-grade software engineering.
              </p>
            </Reveal>
          </div>
        </div>

        <ol className="principles-ledger">
          {PRINCIPLES.map((principle, idx) => (
            <Reveal
              key={principle.number}
              as="li"
              className="principle-row"
              delay={idx % 2}
            >
              <span className="principle-num">{principle.number}</span>
              <h3 className="principle-title">{principle.title}</h3>
              <p className="principle-summary">{principle.summary}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
