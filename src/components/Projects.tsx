import { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Info, Lock, Plus, Minus } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/projects';
import { FeaturedVisual } from './FeaturedVisuals';

function RepoControl({ project }: { project: ProjectItem }) {
  if (project.repositoryUrl) {
    return (
      <a
        href={project.repositoryUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="repo-link"
        aria-label={`View ${project.title} repository on GitHub (opens in new tab)`}
      >
        <span>View on GitHub</span>
        <ExternalLink size={13} aria-hidden="true" />
      </a>
    );
  }

  return (
    <span className="repo-status-badge">
      <Lock size={12} aria-hidden="true" />
      <span>{project.sourceStatus ?? 'Source not published publicly'}</span>
    </span>
  );
}

export function Projects() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const active = PROJECTS[activeIdx];

  const prev = () => setActiveIdx((i) => (i - 1 + PROJECTS.length) % PROJECTS.length);
  const next = () => setActiveIdx((i) => (i + 1) % PROJECTS.length);

  const primaryProjects = PROJECTS.slice(0, 3);
  const secondaryProjects = PROJECTS.slice(3);

  return (
    <section id="projects" className="projects-band" aria-labelledby="projects-exhibition-label">
      <div className="shell">
        {/* Top bar with anchor dot + live counter + prev/next controls */}
        <div className="axon-ex-bar">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="sq-dot" aria-hidden="true" />
            <h2 id="projects-exhibition-label" className="mono-label">
              Engineering Exhibition · 01 — 08
            </h2>
          </div>

          <div className="axon-ex-controls">
            <span className="axon-ex-count">
              {active.index} <span>/ 0{PROJECTS.length}</span>
            </span>
            <div className="exp-nav-btns" role="group" aria-label="Project showcase controls">
              <button type="button" onClick={prev} aria-label="Previous project">
                <ChevronLeft size={17} aria-hidden="true" />
              </button>
              <button type="button" onClick={next} aria-label="Next project">
                <ChevronRight size={17} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Single-Screen Axon Case-Study Stage (tight, visual-first, animated switch!) */}
        <div className="axon-stage-grid" aria-live="polite">
          <div key={`nav-${active.id}`} className="axon-stage-copy">
            <div className="axon-stage-kicker">
              <span className="axon-stage-num">{active.index}</span>
              <div>
                <div className="mono-label">{active.category}</div>
                <div className="case-order-sub">{active.orderLabel}</div>
              </div>
              {active.prominence === 'flagship' && (
                <span className="sim-badge">Flagship</span>
              )}
            </div>

            <h3 className="display-wide axon-stage-headline">{active.headline}</h3>
            <div className="case-project-name">{active.title}</div>
            <p className="axon-stage-overview">{active.overview}</p>

            <div className="axon-stage-outcome">
              <span className="mini-fact-k">Outcome</span>
              <p>{active.outcome}</p>
            </div>

            {active.reportedFigures && (
              <div className="reported-grid">
                {active.reportedFigures.map((fig) => (
                  <div key={fig.label} className="reported-card">
                    <div className="reported-value">{fig.value}</div>
                    <div className="reported-label">{fig.label}</div>
                    <div className="reported-attr">{fig.attribution}</div>
                  </div>
                ))}
              </div>
            )}

            <ul className="project-tags" aria-label={`${active.title} technologies`}>
              {active.stack.slice(0, 6).map((tech) => (
                <li key={tech} className="spec-tag">
                  {tech}
                </li>
              ))}
            </ul>

            <div className="axon-stage-actions">
              <RepoControl project={active} />
              <a
                href={`#spec-${active.id}`}
                className="axon-spec-jump"
                onClick={() => setExpandedId(active.id)}
              >
                <span>Full spec</span>
                <Plus size={13} aria-hidden="true" />
              </a>
            </div>

            {active.caveat && (
              <div className="project-caveat" role="note">
                <Info size={13} aria-hidden="true" />
                <span>{active.caveat}</span>
              </div>
            )}
          </div>

          <div
            key={`vis-${active.id}`}
            className={`axon-stage-visual case-study--${active.stageTheme}`}
          >
            <FeaturedVisual project={active} />
          </div>
        </div>

        {/* Tier 1: Top 3 Prominent Selector Tiles (01 Flagship, 02 Tiny ImageNet, 03 GreenVenture) */}
        <div className="axon-tier-primary" role="tablist" aria-label="Featured projects 01 to 03">
          {primaryProjects.map((p, i) => {
            const isSelected = activeIdx === i;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`axon-tile axon-tile--primary${isSelected ? ' is-active' : ''}${
                  p.prominence === 'flagship' ? ' is-flagship' : ''
                }`}
                onClick={() => setActiveIdx(i)}
              >
                <div className="axon-tile-top">
                  <span className="axon-tile-num">{p.index}</span>
                  <span className="axon-tile-tag">
                    {p.prominence === 'flagship' ? 'FLAGSHIP' : 'PRIMARY'}
                  </span>
                </div>
                <div className="axon-tile-title">{p.title}</div>
                <div className="axon-tile-sub">{p.headline}</div>
                <div className="axon-tile-foot">
                  <span>{p.stack.slice(0, 3).join(' · ')}</span>
                  <span className="axon-tile-dot" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Tier 2: Projects 04–08 Compact Selector Row */}
        <div className="axon-tier-secondary" role="tablist" aria-label="Projects 04 to 08">
          {secondaryProjects.map((p, offset) => {
            const i = offset + 3;
            const isSelected = activeIdx === i;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`axon-tile axon-tile--secondary${isSelected ? ' is-active' : ''}`}
                onClick={() => setActiveIdx(i)}
              >
                <span className="axon-tile-num">{p.index}</span>
                <div className="axon-tile-title">{p.title}</div>
                <div className="axon-tile-sub">{p.orderLabel}</div>
              </button>
            );
          })}
        </div>

        {/* Compact Hairline Engineering Index — expandable full technical specs (01–08) */}
        <div className="axon-ledger-head">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="sq-dot" aria-hidden="true" />
            <span className="mono-label">Complete Engineering Index · Click to expand specs</span>
          </div>
          <span className="mono-label" style={{ color: 'var(--ink-muted)' }}>
            08 Total
          </span>
        </div>

        <div className="axon-ledger">
          {PROJECTS.map((p, i) => {
            const isOpen = expandedId === p.id;
            return (
              <article
                key={p.id}
                id={`spec-${p.id}`}
                className={`axon-ledger-item${isOpen ? ' is-open' : ''}`}
              >
                <button
                  type="button"
                  className="axon-ledger-row"
                  aria-expanded={isOpen}
                  aria-controls={`spec-body-${p.id}`}
                  onClick={() => {
                    setExpandedId(isOpen ? null : p.id);
                    setActiveIdx(i);
                  }}
                >
                  <span className="axon-ledger-num">{p.index}</span>
                  <span className="axon-ledger-title">{p.title}</span>
                  <span className="axon-ledger-cat">{p.stack.slice(0, 3).join(' · ')}</span>
                  <span className="axon-ledger-icon" aria-hidden="true">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>

                {isOpen && (
                  <div id={`spec-body-${p.id}`} className="axon-ledger-body">
                    <div className="case-pa-grid">
                      <div className="case-pa-block">
                        <div className="mini-fact-k">Problem</div>
                        <p>{p.problem}</p>
                      </div>
                      <div className="case-pa-block">
                        <div className="mini-fact-k">Approach &amp; Architecture</div>
                        <p>{p.approach}</p>
                      </div>
                    </div>

                    <ul className="project-bullets">
                      {p.features.map((f) => (
                        <li key={f}>{f}</li>
                      ))}
                    </ul>

                    <div className="axon-stage-actions">
                      <RepoControl project={p} />
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
