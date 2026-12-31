import { useState } from 'react';
import { Cpu, Database, Layers, Lock, Server } from 'lucide-react';

const NODES = [
  {
    id: 'ui',
    code: 'LAYER 01',
    title: 'Client Interface',
    detail: 'Semantic HTML, React components, responsive grids & accessible states.',
    icon: Layers,
    accent: 'terracotta',
  },
  {
    id: 'api',
    code: 'LAYER 02',
    title: 'API & Business Logic',
    detail: 'Express REST routes, validation pipelines & role-aware workflows.',
    icon: Server,
    accent: 'navy',
  },
  {
    id: 'security',
    code: 'CROSS-CUTTING',
    title: 'Security Baseline',
    detail: 'JWT auth, Helmet headers, CORS controls, rate limiting & strict CSP.',
    icon: Lock,
    accent: 'forest',
  },
  {
    id: 'data',
    code: 'LAYER 03',
    title: 'Data Persistence',
    detail: 'Structured MongoDB schemas with Mongoose & growing SQL fundamentals.',
    icon: Database,
    accent: 'navy',
  },
  {
    id: 'ai',
    code: 'EXPLORING',
    title: 'AI & Automation',
    detail: 'Modular multi-engine research concepts & workflow automation.',
    icon: Cpu,
    accent: 'terracotta',
  },
];

/**
 * Custom editorial engineering blueprint illustrating how Laxmikanta approaches
 * full-stack software systems — interactive, keyboard-accessible, zero stock art.
 */
export function HeroBlueprint() {
  const [selectedId, setSelectedId] = useState('ui');
  const activeNode = NODES.find((node) => node.id === selectedId) || NODES[0];

  return (
    <div
      className="blueprint"
      role="region"
      aria-label="Interactive full-stack architecture diagram"
    >
      <div className="blueprint-chrome">
        <div className="blueprint-chrome-left">
          <span className="blueprint-dot dot-terracotta" aria-hidden="true" />
          <span className="blueprint-dot dot-forest" aria-hidden="true" />
          <span className="blueprint-dot dot-ink" aria-hidden="true" />
        </div>
        <span className="blueprint-label">system-architecture.spec</span>
      </div>

      <div className="blueprint-canvas">
        <svg
          className="blueprint-connectors"
          viewBox="0 0 400 280"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M 80 54 L 200 120 L 320 54" className="bp-line" />
          <path d="M 200 120 L 200 184" className="bp-line bp-line-active" />
          <path d="M 88 216 L 200 184 L 312 216" className="bp-line" />
          <circle cx="200" cy="120" r="3.5" className="bp-node-dot" />
          <circle cx="200" cy="184" r="3.5" className="bp-node-dot" />
        </svg>

        <div className="blueprint-grid">
          {NODES.map((node) => {
            const Icon = node.icon;
            const isSelected = node.id === selectedId;
            return (
              <button
                key={node.id}
                type="button"
                className={`bp-card bp-card-${node.id} bp-accent-${node.accent} ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
              >
                <span className="bp-card-top">
                  <Icon size={15} aria-hidden="true" />
                  <span className="bp-card-code">{node.code}</span>
                </span>
                <span className="bp-card-title">{node.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="blueprint-readout" aria-live="polite">
        <div className="readout-meta">
          <span className="readout-tag">{activeNode.code}</span>
          <span className="readout-title">{activeNode.title}</span>
        </div>
        <p className="readout-text">{activeNode.detail}</p>
      </div>
    </div>
  );
}
