import { ABOUT_FACTS } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

const STACK_STRIP = [
  'PYTHON',
  'PYTORCH',
  'SQL',
  'REACT',
  'FASTAPI',
  'AWS',
];

export function StatementBand() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.18);

  return (
    <section id="about" className="statement-band" aria-labelledby="statement-heading">
      <div className="shell">
        <div className="statement-upper">
          <div className="statement-rail">
            <span className="sq-dot" aria-hidden="true" />
            <span className="mono-label">About</span>
          </div>

          <div className="statement-copy">
            <p>
              I’m an <strong>MSc Artificial Intelligence and Machine Learning</strong>{' '}
              student at the <strong>University of Birmingham, Dubai</strong>,
              building on a Bachelor of Engineering in Electronics and Communication
              from <strong>MVJ College of Engineering, Bengaluru</strong>.
            </p>
            <p>
              My experience spans <strong>cloud engineering</strong>,{' '}
              <strong>full-stack development</strong>, <strong>data engineering</strong>,{' '}
              <strong>analytics</strong>, and <strong>applied AI</strong>. I’m
              interested in building practical systems that connect intelligent
              models with useful products.
            </p>
          </div>

          <div className="statement-facts">
            {ABOUT_FACTS.slice(0, 3).map((fact) => (
              <div key={fact.label}>
                <div className="mini-fact-k">{fact.label}</div>
                <div className="mini-fact-v">{fact.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Signature kinetic triple Signal Orange diagonal slash wipe (Frames 2–3) */}
        <div ref={ref} className={`wipe-track${visible ? ' is-wiped' : ''}`}>
          <div className="wipe-outline-slashes" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <div className="wipe-slashes" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <h2 id="statement-heading" className="display-wide wipe-headline">
            Connecting intelligent models with reliable products
          </h2>
        </div>

        {/* Monochrome core stack strip */}
        <div className="stack-strip-head">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
            <span className="sq-dot" aria-hidden="true" />
            <span className="mono-label">Core Stack in Practice</span>
          </div>
          <span className="mono-label" style={{ color: 'var(--ink-muted)' }}>
            AI · Data · Web · Cloud
          </span>
        </div>

        <div className="stack-row" aria-label="Primary technologies">
          {STACK_STRIP.map((item) => (
            <div key={item} className="stack-cell">
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
