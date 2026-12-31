import {
  ArrowRight,
  Briefcase,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  Utensils,
} from 'lucide-react';

/**
 * Distinct abstract interface/architecture illustrations for each project.
 * Explicitly labeled as conceptual illustrations — NOT real screenshots.
 */
export function CareerConnectVisual() {
  return (
    <div className="pv-frame pv-career" aria-hidden="true">
      <div className="pv-header">
        <span className="pv-mono">WORKFLOW · DUAL-ROLE PORTAL</span>
        <span className="pv-badge pv-badge-forest">JWT · RBAC</span>
      </div>

      <div className="pv-career-body">
        <div className="pv-role-column">
          <div className="pv-role-head">
            <UserCheck size={15} />
            <span>Candidate</span>
          </div>
          <div className="pv-wire-card">
            <div className="pv-wire-title">Browse Listings</div>
            <div className="pv-wire-line w-85" />
            <div className="pv-wire-line w-60" />
          </div>
          <div className="pv-wire-card pv-wire-accent">
            <div className="pv-wire-title">Apply + Resume Upload</div>
            <div className="pv-status-row">
              <span className="pv-pill">Pending</span>
              <span className="pv-pill pv-pill-forest">Shortlisted</span>
            </div>
          </div>
        </div>

        <div className="pv-bridge">
          <span className="pv-bridge-node">REST API</span>
          <ArrowRight size={14} />
          <span className="pv-bridge-node pv-bridge-dark">MongoDB</span>
        </div>

        <div className="pv-role-column">
          <div className="pv-role-head">
            <Briefcase size={15} />
            <span>Employer</span>
          </div>
          <div className="pv-wire-card">
            <div className="pv-wire-title">Manage Postings</div>
            <div className="pv-wire-line w-75" />
            <div className="pv-wire-line w-50" />
          </div>
          <div className="pv-wire-card">
            <div className="pv-wire-title">Review Applicants</div>
            <div className="pv-wire-inline">
              <CheckCircle2 size={13} />
              <span>Status &amp; Resume Download</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NearBiteVisual() {
  return (
    <div className="pv-frame pv-nearbite" aria-hidden="true">
      <div className="pv-header">
        <span className="pv-mono">CONCEPT · LOCAL DISCOVERY FLOW</span>
        <span className="pv-badge pv-badge-terracotta">In Progress</span>
      </div>

      <div className="pv-nb-search">
        <Search size={15} />
        <span className="pv-nb-placeholder">Search nearby restaurants &amp; local spots...</span>
      </div>

      <div className="pv-nb-chips">
        <span className="pv-chip pv-chip-active">All Spots</span>
        <span className="pv-chip">Cafes</span>
        <span className="pv-chip">Local Kitchens</span>
        <span className="pv-chip">Quick Bites</span>
      </div>

      <div className="pv-nb-grid">
        <div className="pv-nb-tile">
          <div className="pv-nb-thumb">
            <Utensils size={18} />
          </div>
          <div className="pv-wire-line w-85" />
          <div className="pv-nb-meta">
            <MapPin size={12} />
            <span>Local listing</span>
          </div>
        </div>
        <div className="pv-nb-tile">
          <div className="pv-nb-thumb pv-nb-thumb-alt">
            <Utensils size={18} />
          </div>
          <div className="pv-wire-line w-75" />
          <div className="pv-nb-meta">
            <MapPin size={12} />
            <span>Category filter</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({ theme }) {
  if (theme === 'career') return <CareerConnectVisual />;
  if (theme === 'nearbite') return <NearBiteVisual />;
  return null;
}