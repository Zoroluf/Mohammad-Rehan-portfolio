import { AlertCircle, ArrowUpRight, ExternalLink, Info } from 'lucide-react';
import { SITE_CONFIG } from '../../site.config';
import { isPlaceholderUrl, PROJECTS, type ProjectItem } from '../data/projects';
import { useReveal } from '../hooks/useReveal';
import { GitHubMark } from './Icons';
import { ProjectVisual } from './ProjectVisuals';

function ProjectRepositoryLink({ project }: { project: ProjectItem }) {
  const placeholder = isPlaceholderUrl(project.repositoryUrl);

  if (placeholder) {
    return (
      <div className="repo-placeholder">
        <span
          className="repo-placeholder-label"
          aria-label={`View project on GitHub for ${project.title} — repository URL placeholder not yet configured`}
        >
          <ExternalLink size={14} aria-hidden="true" />
          <span>View project on GitHub</span>
        </span>
        <span className="repo-placeholder-pill">
          <AlertCircle size={12} aria-hidden="true" />
          <span>Add repository URL</span>
        </span>
        <span className="repo-placeholder-hint">
          Placeholder in src/data/projects.ts: {project.repositoryUrl}
        </span>
      </div>
    );
  }

  return (
    <a
      href={project.repositoryUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="repo-link"
      aria-label={`View ${project.title} on GitHub (opens in new tab)`}
    >
      <span>View project on GitHub</span>
      <ExternalLink size={15} aria-hidden="true" />
    </a>
  );
}

export function Projects() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.08);

  return (
    <section
      id="projects"
      className="section section-divider"
      aria-labelledby="projects-heading"
    >
      <div
        ref={ref}
        className={`container reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="projects-top-bar">
          <div className="section-header">
            <span className="eyebrow">Selected Projects</span>
            <h2 id="projects-heading" className="section-title">
              Evidence of applied AI, data engineering, and cloud systems.
            </h2>
            <p className="section-lead">
              A focused selection of team, hackathon, and internship-adjacent builds
              with transparent labeling of validation splits, simulated outputs, and
              reported figures.
            </p>
          </div>

          <a
            href={SITE_CONFIG.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="github-profile-cta"
            aria-label="Visit Mohammad Rehan's GitHub profile (opens in new tab)"
          >
            <GitHubMark />
            <span>Visit my GitHub profile</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className={`project-card project-card--${project.id}${
                project.featured ? ' project-card--featured' : ''
              }`}
              aria-labelledby={`project-title-${project.id}`}
            >
              <div className="project-media">
                <ProjectVisual project={project} />
              </div>

              <div className="project-body">
                <div className="project-meta">
                  <span className="project-index">PROJECT {project.index}</span>
                  <span className="project-category">{project.category}</span>
                </div>

                <h3 id={`project-title-${project.id}`} className="project-title">
                  {project.title}
                </h3>

                <p className="project-summary">{project.summary}</p>

                <div className="project-outcome">{project.outcome}</div>

                <ul className="project-highlights">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                {project.reportedFigures && (
                  <div className="reported-grid" aria-label="Reported project metrics">
                    {project.reportedFigures.map((fig) => (
                      <div key={fig.label} className="reported-card">
                        <div className="reported-value">{fig.value}</div>
                        <div className="reported-label">{fig.label}</div>
                        <div className="reported-attribution">{fig.attribution}</div>
                      </div>
                    ))}
                  </div>
                )}

                {project.caveat && (
                  <div className="project-caveat" role="note">
                    <Info size={14} aria-hidden="true" />
                    <span>{project.caveat}</span>
                  </div>
                )}

                <ul className="project-tags" aria-label={`${project.title} technologies`}>
                  {project.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="project-footer">
                  <ProjectRepositoryLink project={project} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
