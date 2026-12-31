import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Github,
  Info,
  Lock,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { ProjectVisual } from '../components/ProjectVisuals';
import { SafeExternalLink } from '../components/SafeExternalLink';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project) {
      document.title = `${project.name} — LAKSH | Project Case Study`;
    }
  }, [project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const prevProject = PROJECTS[(projectIndex - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <main id="main-content" className={`case-study case-study-${project.theme}`}>
      <div className="container">
        <div className="case-back-bar">
          <Link to="/#projects" className="btn-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to Selected Projects</span>
          </Link>
        </div>

        <header className="case-hero">
          <div className="project-meta-row">
            <span className="project-index">CASE STUDY {project.index}</span>
            <span className="project-category">{project.category}</span>
          </div>

          <div className="case-title-row">
            <h1 className="case-title">{project.name}</h1>
            <span className={`status-pill status-pill-${project.statusTone}`}>
              {project.status}
            </span>
          </div>

          <p className="case-summary">{project.summary}</p>

          <div className="case-actions">
            {project.githubUrl ? (
              <SafeExternalLink href={project.githubUrl} className="btn btn-primary">
                <Github size={17} aria-hidden="true" />
                <span>View GitHub Repository</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </SafeExternalLink>
            ) : (
              <span className="repo-status-note">
                <Lock size={15} aria-hidden="true" />
                <span>Source repository is not yet publicly published</span>
              </span>
            )}
          </div>
        </header>

        <figure className="case-visual-block">
          <ProjectVisual theme={project.theme} />
          <figcaption className="project-caption">
            {project.illustrationCaption}
          </figcaption>
        </figure>

        <div className="case-verification-banner" role="note">
          <Info size={18} aria-hidden="true" />
          <p>{project.verificationNote}</p>
        </div>

        <div className="case-content-grid">
          <section className="case-block">
            <h2 className="case-section-title">Problem Statement</h2>
            <p className="body-paragraph">{project.problem}</p>
          </section>

          <section className="case-block">
            <h2 className="case-section-title">Intended Users</h2>
            <ul className="case-list">
              {project.intendedUsers.map((user) => (
                <li key={user}>{user}</li>
              ))}
            </ul>
          </section>

          <section className="case-block case-block-wide">
            <h2 className="case-section-title">Solution &amp; Architecture</h2>
            <p className="body-paragraph">{project.solution}</p>
          </section>

          <section className="case-block">
            <h2 className="case-section-title">Key Features</h2>
            <ul className="case-feature-list">
              {project.features.map((feature) => (
                <li key={feature}>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="case-block">
            <h2 className="case-section-title">My Development Contribution</h2>
            <p className="body-paragraph">{project.contribution}</p>

            <h3 className="case-sub-title">Technologies &amp; Focus Areas</h3>
            <ul className="project-tech-list">
              {project.technologies.map((tech) => (
                <li key={tech} className="tech-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {project.verifiedEndpoints && (
            <section className="case-block case-block-wide">
              <h2 className="case-section-title">Verified API Surface</h2>
              <p className="case-table-intro">
                Main routes documented in the public CareerConnect repository:
              </p>
              <div className="endpoint-table-wrap">
                <table className="endpoint-table">
                  <thead>
                    <tr>
                      <th scope="col">Method</th>
                      <th scope="col">Endpoint</th>
                      <th scope="col">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.verifiedEndpoints.map((ep) => (
                      <tr key={`${ep.method}-${ep.path}`}>
                        <td>
                          <span className={`http-badge http-${ep.method.toLowerCase()}`}>
                            {ep.method}
                          </span>
                        </td>
                        <td>
                          <code>{ep.path}</code>
                        </td>
                        <td>{ep.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>

        <nav className="case-pagination" aria-label="Other projects">
          <Link to={`/projects/${prevProject.slug}`} className="case-page-link">
            <span className="case-page-dir">
              <ArrowLeft size={14} aria-hidden="true" />
              Previous Project
            </span>
            <span className="case-page-name">{prevProject.name}</span>
          </Link>
          <Link
            to={`/projects/${nextProject.slug}`}
            className="case-page-link case-page-next"
          >
            <span className="case-page-dir">
              Next Project
              <ArrowRight size={14} aria-hidden="true" />
            </span>
            <span className="case-page-name">{nextProject.name}</span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
