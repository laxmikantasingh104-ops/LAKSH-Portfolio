import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Github, Lock } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectVisual } from '../components/ProjectVisuals';
import { SafeExternalLink } from '../components/SafeExternalLink';
import { Reveal } from '../components/Reveal';

export function Projects() {
  return (
    <section
      id="projects"
      className="section projects-section"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="section-header-grid">
          <div className="section-index-col">
            <span className="section-index">04 / Projects</span>
          </div>
          <div className="section-title-col">
            <Reveal>
              <h2 id="projects-heading" className="section-title">
                Selected <em className="serif-italic">work.</em>
              </h2>
              <p className="section-subtitle">
                Three distinct projects spanning full-stack web workflows, local
                discovery, and modular fintech research &mdash; presented with
                honest development statuses.
              </p>
            </Reveal>
          </div>
        </div>
      </div>

      <div className="projects-showcase">
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            className={`project-band project-band-${project.theme}`}
          >
            <div className="container">
              <Reveal className={`project-layout project-layout-${project.theme}`}>
                <div className="project-copy">
                  <div className="project-meta-row">
                    <span className="project-index">{project.index}</span>
                    <span className="project-category">{project.category}</span>
                  </div>

                  <div className="project-title-group">
                    <h3 className="project-title">{project.name}</h3>
                    <span
                      className={`status-pill status-pill-${project.statusTone}`}
                    >
                      {project.status}
                    </span>
                  </div>

                  <p className="project-summary">{project.summary}</p>

                  <div className="project-problem-box">
                    <h4 className="mini-heading">Problem Addressed</h4>
                    <p>{project.problem}</p>
                  </div>

                  <ul className="project-tech-list" aria-label={`${project.name} technologies`}>
                    {project.technologies.slice(0, 8).map((tech) => (
                      <li key={tech} className="tech-tag">
                        {tech}
                      </li>
                    ))}
                    {project.technologies.length > 8 && (
                      <li className="tech-tag tech-tag-more">
                        +{project.technologies.length - 8} more
                      </li>
                    )}
                  </ul>

                  <div className="project-actions">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="btn btn-primary"
                    >
                      <span>View Case Study</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>

                    {project.githubUrl ? (
                      <SafeExternalLink
                        href={project.githubUrl}
                        className="btn btn-secondary"
                        ariaLabel={`View ${project.name} repository on GitHub`}
                      >
                        <Github size={16} aria-hidden="true" />
                        <span>GitHub Repo</span>
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </SafeExternalLink>
                    ) : (
                      <span className="repo-status-note">
                        <Lock size={14} aria-hidden="true" />
                        <span>Repository not yet public</span>
                      </span>
                    )}
                  </div>
                </div>

                <figure className="project-figure">
                  <ProjectVisual theme={project.theme} />
                  <figcaption className="project-caption">
                    {project.illustrationCaption}
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
