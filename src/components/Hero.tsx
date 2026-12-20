import { useRef, type PointerEvent } from 'react';
import { ArrowDownRight, ArrowUpRight, Cloud, Cpu, Database } from 'lucide-react';
import { SITE_CONFIG } from '../../site.config';
import { GitHubMark, LinkedInMark } from './Icons';

export function Hero() {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const node = cardRef.current;
    if (!node) return;
    if (e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = node.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    node.style.setProperty('--tilt-x', `${(-y * 5.2).toFixed(2)}deg`);
    node.style.setProperty('--tilt-y', `${(x * 5.8).toFixed(2)}deg`);
  };

  const handlePointerLeave = () => {
    const node = cardRef.current;
    if (!node) return;
    node.style.setProperty('--tilt-x', '0deg');
    node.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div>
          <div className="hero-status">
            <span className="hero-status-dot" aria-hidden="true" />
            <span>MSc AI &amp; ML · University of Birmingham Dubai</span>
          </div>

          <h1 id="hero-heading" className="hero-title">
            Building intelligent systems across{' '}
            <span className="hero-title-accent">AI, data, and cloud.</span>
          </h1>

          <p className="hero-description">
            I’m Mohammad Rehan, an MSc Artificial Intelligence and Machine Learning
            student at the University of Birmingham Dubai, with hands-on experience in
            AI applications, data pipelines, and AWS cloud infrastructure.
          </p>

          <div className="hero-cta-row">
            <a href="#projects" className="btn btn-primary">
              <span>Explore my work</span>
              <ArrowDownRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <span>Get in touch</span>
            </a>
          </div>

          <div className="hero-social-row" aria-label="External profiles">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Visit Mohammad Rehan on GitHub (opens in new tab)"
            >
              <GitHubMark />
              <span>GitHub</span>
              <ArrowUpRight size={14} className="social-link-arrow" aria-hidden="true" />
            </a>
            <a
              href={SITE_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label="Visit Mohammad Rehan on LinkedIn (opens in new tab)"
            >
              <LinkedInMark />
              <span>LinkedIn</span>
              <ArrowUpRight size={14} className="social-link-arrow" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div
          className="hero-visual-wrap"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div ref={cardRef} className="hero-visual-card">
            <div className="hero-visual-header">
              <span>Systems Topology</span>
              <span className="hero-visual-badge">AI · DATA · CLOUD</span>
            </div>

            <svg
              className="hero-svg"
              viewBox="0 0 420 290"
              fill="none"
              role="img"
              aria-label="Connected diagram illustrating how AI and machine learning models, data pipelines, and cloud infrastructure operate together."
            >
              <defs>
                <linearGradient id="edgeCyan" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.28" />
                </linearGradient>
                <linearGradient id="edgeWarm" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#E5B97C" stopOpacity="0.72" />
                </linearGradient>
                <radialGradient id="coreGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Subtle orbital rings */}
              <ellipse
                cx="210"
                cy="145"
                rx="168"
                ry="108"
                stroke="#FFFFFF"
                strokeOpacity="0.06"
                strokeWidth="1"
              />
              <ellipse
                cx="210"
                cy="145"
                rx="116"
                ry="74"
                stroke="#38BDF8"
                strokeOpacity="0.12"
                strokeWidth="1"
                strokeDasharray="3 6"
              />

              {/* Central glow */}
              <circle cx="210" cy="145" r="78" fill="url(#coreGlow)" />

              {/* Connected data paths */}
              <g strokeWidth="1.5" strokeLinecap="round">
                <path
                  d="M90 88 C 145 92, 165 118, 210 145"
                  stroke="url(#edgeCyan)"
                  className="hero-flow-line"
                />
                <path
                  d="M332 82 C 282 96, 250 118, 210 145"
                  stroke="url(#edgeWarm)"
                  className="hero-flow-line"
                />
                <path
                  d="M114 216 C 154 198, 178 175, 210 145"
                  stroke="url(#edgeCyan)"
                  className="hero-flow-line"
                />
                <path
                  d="M318 212 C 276 196, 248 172, 210 145"
                  stroke="url(#edgeWarm)"
                  className="hero-flow-line"
                />
                <path
                  d="M90 88 L332 82"
                  stroke="#FFFFFF"
                  strokeOpacity="0.08"
                />
                <path
                  d="M114 216 L318 212"
                  stroke="#FFFFFF"
                  strokeOpacity="0.08"
                />
              </g>

              {/* Center core node */}
              <circle
                cx="210"
                cy="145"
                r="34"
                stroke="#38BDF8"
                strokeOpacity="0.28"
                strokeWidth="1"
                className="hero-pulse-ring"
              />
              <circle
                cx="210"
                cy="145"
                r="24"
                fill="#0D1727"
                stroke="#38BDF8"
                strokeOpacity="0.65"
                strokeWidth="1.4"
              />
              <circle cx="210" cy="145" r="5" fill="#7DD3FC" />

              {/* AI / ML Node (Top-left) */}
              <g transform="translate(90, 88)">
                <rect
                  x="-48"
                  y="-22"
                  width="96"
                  height="44"
                  rx="12"
                  fill="#0B1320"
                  stroke="rgba(56, 189, 248, 0.42)"
                />
                <circle cx="-30" cy="0" r="4" fill="#38BDF8" />
                <text
                  x="-18"
                  y="-3"
                  fill="#F5F7FA"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  AI / ML
                </text>
                <text
                  x="-18"
                  y="11"
                  fill="#8C9BB0"
                  fontSize="8.5"
                  fontFamily="ui-monospace, monospace"
                >
                  CNNs · RAG
                </text>
              </g>

              {/* Cloud Node (Top-right) */}
              <g transform="translate(328, 82)">
                <rect
                  x="-52"
                  y="-22"
                  width="104"
                  height="44"
                  rx="12"
                  fill="#0B1320"
                  stroke="rgba(229, 185, 124, 0.42)"
                />
                <circle cx="-34" cy="0" r="4" fill="#E5B97C" />
                <text
                  x="-22"
                  y="-3"
                  fill="#F5F7FA"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  Cloud
                </text>
                <text
                  x="-22"
                  y="11"
                  fill="#8C9BB0"
                  fontSize="8.5"
                  fontFamily="ui-monospace, monospace"
                >
                  AWS · VPC
                </text>
              </g>

              {/* Data Pipelines Node (Bottom-left) */}
              <g transform="translate(106, 214)">
                <rect
                  x="-54"
                  y="-22"
                  width="108"
                  height="44"
                  rx="12"
                  fill="#0B1320"
                  stroke="rgba(96, 165, 250, 0.36)"
                />
                <circle cx="-36" cy="0" r="4" fill="#60A5FA" />
                <text
                  x="-24"
                  y="-3"
                  fill="#F5F7FA"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  Data
                </text>
                <text
                  x="-24"
                  y="11"
                  fill="#8C9BB0"
                  fontSize="8.5"
                  fontFamily="ui-monospace, monospace"
                >
                  SQL · ETL · BI
                </text>
              </g>

              {/* Product APIs Node (Bottom-right) */}
              <g transform="translate(318, 212)">
                <rect
                  x="-54"
                  y="-22"
                  width="108"
                  height="44"
                  rx="12"
                  fill="#0B1320"
                  stroke="rgba(255, 255, 255, 0.18)"
                />
                <circle cx="-36" cy="0" r="4" fill="#7DD3FC" />
                <text
                  x="-24"
                  y="-3"
                  fill="#F5F7FA"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="system-ui, sans-serif"
                >
                  Products
                </text>
                <text
                  x="-24"
                  y="11"
                  fill="#8C9BB0"
                  fontSize="8.5"
                  fontFamily="ui-monospace, monospace"
                >
                  React · APIs
                </text>
              </g>

              {/* Corner micro labels */}
              <text
                x="14"
                y="278"
                fill="#5A687D"
                fontSize="8.5"
                fontFamily="ui-monospace, monospace"
              >
                DUBAI, UAE
              </text>
              <text
                x="406"
                y="278"
                textAnchor="end"
                fill="#5A687D"
                fontSize="8.5"
                fontFamily="ui-monospace, monospace"
              >
                SYSTEMS OVERVIEW
              </text>
            </svg>

            <div className="hero-visual-legend">
              <div className="legend-pill">
                <div className="legend-title">
                  <Cpu size={13} color="#38BDF8" aria-hidden="true" />
                  <span>AI / ML</span>
                </div>
                <div className="legend-sub">PyTorch &amp; RAG</div>
              </div>
              <div className="legend-pill">
                <div className="legend-title">
                  <Database size={13} color="#60A5FA" aria-hidden="true" />
                  <span>Data</span>
                </div>
                <div className="legend-sub">SQL &amp; ETL</div>
              </div>
              <div className="legend-pill">
                <div className="legend-title">
                  <Cloud size={13} color="#E5B97C" aria-hidden="true" />
                  <span>Cloud</span>
                </div>
                <div className="legend-sub">AWS &amp; CI/CD</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
