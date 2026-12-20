import { SKILL_GROUPS } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

export function Skills() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.1);

  return (
    <section
      id="skills"
      className="section section-divider"
      aria-labelledby="skills-heading"
    >
      <div
        ref={ref}
        className={`container reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="eyebrow">Skills</span>
          <h2 id="skills-heading" className="section-title">
            Tools and foundations, grouped by how they ship.
          </h2>
          <p className="section-lead">
            Organized across programming languages, AI and data workflows, and web
            and cloud infrastructure for quick scanning.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.id}
              className={`skill-group skill-group--${group.id}`}
            >
              <div className="skill-group-header">
                <h3 className="skill-group-title">{group.title}</h3>
                <p className="skill-group-sub">{group.subtitle}</p>
              </div>

              {group.id === 'languages' && (
                <ul className="skill-list">
                  {group.items.map((skill, idx) => (
                    <li key={skill} className="skill-item">
                      <span>{skill}</span>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.68rem',
                          color: 'var(--text-muted)',
                        }}
                        aria-hidden="true"
                      >
                        0{idx + 1}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              {group.id === 'ai-data' && (
                <ul className="skill-grid-items">
                  {group.items.map((skill) => (
                    <li key={skill} className="skill-item">
                      {skill}
                    </li>
                  ))}
                </ul>
              )}

              {group.id === 'web-cloud' && (
                <ul className="skill-tags">
                  {group.items.map((skill) => (
                    <li key={skill} className="skill-item">
                      {skill}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
