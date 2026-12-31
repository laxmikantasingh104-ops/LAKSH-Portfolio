import { useEffect, useRef } from 'react';
import { ArrowUpRight, FileText, X } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SafeExternalLink } from './SafeExternalLink';

/**
 * Accessible fallback dialog shown when no verified PDF resume file has been
 * placed at /public/resume/Laxmikanta-Singh-Resume.pdf yet.
 */
export function ResumeModal({ isOpen, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevActive = document.activeElement;
    closeButtonRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.body.classList.add('modal-open');

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.classList.remove('modal-open');
      if (prevActive && typeof prevActive.focus === 'function') {
        prevActive.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        aria-describedby="resume-modal-desc"
      >
        <div className="modal-header">
          <div className="modal-eyebrow">
            <FileText size={16} aria-hidden="true" />
            <span>Resume Availability</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close resume dialog"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <h3 id="resume-modal-title" className="modal-title">
          PDF resume is currently being updated.
        </h3>
        <p id="resume-modal-desc" className="modal-text">
          Rather than serving an outdated or placeholder document, this portfolio
          waits until a verified PDF resume is published. In the meantime, you
          can review Laxmikanta Singh’s public work and profile directly below.
        </p>

        <div className="modal-actions">
          <SafeExternalLink
            href={SITE_CONFIG.social.linkedin}
            className="btn btn-primary"
          >
            <span>View LinkedIn Profile</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </SafeExternalLink>
          <SafeExternalLink
            href={SITE_CONFIG.social.github}
            className="btn btn-secondary"
          >
            <span>Browse GitHub</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </SafeExternalLink>
        </div>
      </div>
    </div>
  );
}
