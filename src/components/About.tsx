import { ABOUT_FACTS } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

export function About() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="section section-divider"
      aria-labelledby="about-heading"
    >
      <div
        ref={ref}
        className={`container reveal${visible ? ' is-visible' : ''}`}
      >
        <div className="section-header">
          <span className="eyebrow">About</span>
          <h2 id="about-heading" className="section-title">
            Turning models, data, and infrastructure into practical products.
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              I’m an <strong>MSc Artificial Intelligence and Machine Learning</strong>{' '}
              student at the <strong>University of Birmingham, Dubai</strong>,
              building on a Bachelor of Engineering in Electronics and Communication
              from <strong>MVJ College of Engineering, Bengaluru</strong>.
            </p>
            <p>
              My hands-on experience spans <strong>cloud engineering</strong>,{' '}
              <strong>full-stack development</strong>, <strong>data engineering</strong>,{' '}
              <strong>analytics</strong>, and <strong>applied AI</strong> — from
              configuring AWS VPCs and EC2 environments to shipping SQL-backed
              dashboards, automated ETL pipelines, and RAG-driven applications.
            </p>
            <p>
              I’m most interested in engineering practical systems where intelligent
              models connect reliably to useful, maintainable products that people can
              actually depend on.
            </p>
          </div>

          <aside className="facts-panel" aria-label="Academic and technical snapshot">
            {ABOUT_FACTS.map((fact) => (
              <div key={fact.label} className="fact-row">
                <div className="fact-label">{fact.label}</div>
                <div className="fact-value">{fact.value}</div>
                <div className="fact-detail">{fact.detail}</div>
              </div>
            ))}
          </aside>
        </div>
      </div>
    </section>
  );
}
