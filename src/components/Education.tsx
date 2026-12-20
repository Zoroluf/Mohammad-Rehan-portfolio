import { Award, GraduationCap, Shield } from 'lucide-react';
import { ACTIVITIES, CREDENTIALS, EDUCATION } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

export function Education() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.08);

  return (
    <section
      id="education"
      className="section section-divider"
      aria-labelledby="education-heading"
    >
      <div
        ref={ref}
        className={`container reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="eyebrow">Education &amp; Credentials</span>
          <h2 id="education-heading" className="section-title">
            Academic grounding, certifications, and team activities.
          </h2>
        </div>

        <div className="edu-grid">
          {EDUCATION.map((edu) => (
            <article key={edu.id} className="lift-card">
              <div className="card-kicker">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <GraduationCap size={14} aria-hidden="true" />
                  <span>Degree</span>
                </span>
                {edu.status && <span className="status-pill">{edu.status}</span>}
              </div>
              <h3 className="edu-degree">{edu.degree}</h3>
              <div className="edu-school">{edu.institution}</div>
              <div className="edu-meta">
                <span>{edu.location}</span>
                <span>{edu.period}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="cred-grid" aria-label="Certifications and leadership credentials">
          {CREDENTIALS.map((cred) => (
            <article key={cred.id} className="lift-card">
              <div className={`card-kicker${cred.kind === 'Leadership' ? ' card-kicker-warm' : ''}`}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                  {cred.kind === 'Certification' ? (
                    <Award size={14} aria-hidden="true" />
                  ) : (
                    <Shield size={14} aria-hidden="true" />
                  )}
                  <span>{cred.kind}</span>
                </span>
              </div>
              <h3 className="cred-title">{cred.title}</h3>
              <div className="cred-issuer">{cred.issuer}</div>
            </article>
          ))}
        </div>

        <h3 className="activities-subhead">Activities &amp; Hackathons</h3>
        <div className="activities-grid">
          {ACTIVITIES.map((activity) => (
            <article key={activity.id} className="lift-card">
              <div className="card-kicker card-kicker-warm">
                <span>{activity.period}</span>
              </div>
              <h4 className="edu-degree" style={{ fontSize: '1.05rem' }}>
                {activity.organization}
              </h4>
              <div className="edu-school" style={{ fontSize: '0.88rem' }}>
                {activity.role}
              </div>
              <p className="activity-desc">{activity.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
