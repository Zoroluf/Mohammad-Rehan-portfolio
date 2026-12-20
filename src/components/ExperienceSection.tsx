import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ACTIVITIES, CREDENTIALS, EDUCATION, EXPERIENCE } from '../data/profile';

export function ExperienceSection() {
  const [idx, setIdx] = useState(0);
  const current = EXPERIENCE[idx];

  const prev = () => setIdx((i) => (i - 1 + EXPERIENCE.length) % EXPERIENCE.length);
  const next = () => setIdx((i) => (i + 1) % EXPERIENCE.length);

  return (
    <section id="experience" className="exp-band" aria-labelledby="experience-heading">
      <div className="shell">
        <div className="exp-carousel">
          <div className="exp-rail">
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                <span className="sq-dot" aria-hidden="true" />
                <h2 id="experience-heading" className="mono-label">
                  Experience
                </h2>
              </div>
              <div className="exp-counter" style={{ marginTop: '0.75rem' }}>
                0{idx + 1} <span>/ 0{EXPERIENCE.length}</span>
              </div>
            </div>

            <div className="exp-nav-btns" role="group" aria-label="Experience slide controls">
              <button type="button" onClick={prev} aria-label="Previous role">
                <ChevronLeft size={18} aria-hidden="true" />
              </button>
              <button type="button" onClick={next} aria-label="Next role">
                <ChevronRight size={18} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="exp-slide-wrap">
            <div className="exp-quote-mark" aria-hidden="true">
              “
            </div>
            <div key={current.id} className="exp-slide-content">
              <div className="exp-slide-company">
                {current.company} · {current.period}
              </div>
              <h3 className="display-wide exp-slide-role">{current.role}</h3>
              <ul className="exp-slide-bullets">
                {current.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Full 4-internship quick-select strip */}
        <div className="exp-index-strip" role="tablist" aria-label="All internships">
          {EXPERIENCE.map((item, i) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === i}
              className={`exp-idx-btn${idx === i ? ' is-active' : ''}`}
              onClick={() => setIdx(i)}
            >
              <span className="exp-idx-period">{item.period}</span>
              <span className="exp-idx-company">{item.company}</span>
              <span className="exp-idx-role">{item.role}</span>
            </button>
          ))}
        </div>

        {/* Hatched band dividing Experience from Education & Credentials */}
        <div className="hatch-band" aria-hidden="true" />

        <div className="stack-strip-head">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="sq-dot" aria-hidden="true" />
            <span className="mono-label">Education &amp; Credentials</span>
          </div>
          <span className="mono-label" style={{ color: 'var(--ink-muted)' }}>
            Degrees · Certifications · Leadership
          </span>
        </div>

        <div className="creds-grid">
          {EDUCATION.map((edu) => (
            <article key={edu.id} className="cred-cell">
              <div className="mini-fact-k">{edu.period}</div>
              <h3 className="cred-title">{edu.degree}</h3>
              <div className="cred-sub">
                {edu.institution} · {edu.location}
              </div>
            </article>
          ))}
          {CREDENTIALS.map((cred) => (
            <article key={cred.id} className="cred-cell">
              <div className="mini-fact-k">{cred.kind}</div>
              <h3 className="cred-title">{cred.title}</h3>
              <div className="cred-sub">{cred.issuer}</div>
            </article>
          ))}
          <article className="cred-cell" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <div className="mini-fact-k">Core Focus</div>
            <div className="cred-title">AI, Data &amp; Cloud Systems</div>
            <div className="cred-sub">Practical engineering from model training to AWS deployment.</div>
          </article>
        </div>

        <div className="activities-row">
          {ACTIVITIES.map((act) => (
            <article key={act.id} className="activity-cell">
              <div className="mini-fact-k">{act.period}</div>
              <h3 className="cred-title">{act.organization}</h3>
              <div className="cred-sub" style={{ fontWeight: 500, color: 'var(--ink-primary)' }}>
                {act.role}
              </div>
              <p className="cred-sub" style={{ marginTop: '0.5rem', lineHeight: 1.55 }}>
                {act.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
