import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found — LAKSH';
  }, []);

  return (
    <main id="main-content" className="not-found-page">
      <div className="container not-found-inner">
        <span className="not-found-code">404</span>
        <h1 className="not-found-title">
          This route does <em className="serif-italic">not exist.</em>
        </h1>
        <p className="not-found-text">
          The page you tried to reach may have moved, been renamed, or never
          existed. Head back to the portfolio homepage to continue exploring.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Return Home</span>
          </Link>
          <Link to="/#projects" className="btn btn-secondary">
            <span>Browse Projects</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
