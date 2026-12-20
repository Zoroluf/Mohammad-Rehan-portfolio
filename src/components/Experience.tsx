import { useState } from 'react';
import { EXPERIENCE } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

export function Experience() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.08);
  const [activeId, setActiveId] = useState<string>(EXPERIENCE[0].id);

  return (
    <section
      id="experience"
      className="section section-divider"
      aria-labelledby="experience-heading"
    >
      <div
        ref={ref}
        className={`container reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="eyebrow">Experience</span>
          <h2 id="experience-heading" className="section-title">
            Hands-on roles across cloud, full-stack, and data engineering.
          </h2>
          <p className="section-lead">
            Internships focused on shipping real infrastructure, automated data
            pipelines, analytics dashboards, and user-facing web applications.
          </p>
        </div>

        <ol className="timeline">
          {EXPERIENCE.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li
                key={item.id}
                className={`timeline-item${item.accent === 'warm' ? ' timeline-item--warm' : ''}${
                  isActive ? ' is-active' : ''
                }`}
                onMouseEnter={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
              >
                <span className="timeline-dot" aria-hidden="true" />
                <article className="timeline-card">
                  <div className="timeline-head">
                    <h3 className="timeline-role">{item.role}</h3>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <div className="timeline-company">
                    {item.company}
                    {item.location ? ` · ${item.location}` : ''}
                  </div>
                  <ul className="timeline-bullets">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
