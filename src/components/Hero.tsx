import { useRef, type PointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../site.config';
import { GitHubMark, LinkedInMark } from './Icons';

export function Hero() {
  const hwRef = useRef<HTMLDivElement | null>(null);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    const node = hwRef.current;
    if (!node || e.pointerType !== 'mouse') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    node.style.setProperty('--tilt-x', `${(-y * 9).toFixed(2)}deg`);
    node.style.setProperty('--tilt-y', `${(x * 11).toFixed(2)}deg`);
  };

  const onLeave = () => {
    const node = hwRef.current;
    if (!node) return;
    node.style.setProperty('--tilt-x', '0deg');
    node.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <section
      id="top"
      className="axon-hero"
      aria-labelledby="hero-heading"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="shell">
        <div className="hero-top-grid">
          <div className="hero-left-rail">
            <div className="hero-rail-note">
              <span className="sq-dot" aria-hidden="true" />
              <span>
                MSc AI &amp; ML student at University of Birmingham Dubai.
                Building across AI applications, data pipelines, and AWS cloud
                infrastructure.
              </span>
            </div>
            <div className="mono-label" style={{ color: 'var(--ink-muted)' }}>
              SYS // 01 — DUBAI, UAE
            </div>
          </div>

          <div className="hero-center-stage" style={{ perspective: '900px' }}>
            <h1 id="hero-heading" className="display-wide hero-headline-upper">
              Build
              <br />
              Intelligent
              <br />
              Systems
            </h1>

            {/* Tactile isometric industrial AI/compute switch hardware motif */}
            <div ref={hwRef} className="hero-hardware-float" aria-hidden="true">
              <svg viewBox="0 0 420 230" fill="none">
                <defs>
                  <linearGradient id="casingTop" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#F5F3EE" />
                    <stop offset="100%" stopColor="#D7D3CA" />
                  </linearGradient>
                  <linearGradient id="casingSide" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#C4C0B7" />
                    <stop offset="100%" stopColor="#9A958C" />
                  </linearGradient>
                  <linearGradient id="orangeBezel" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FF7128" />
                    <stop offset="100%" stopColor="#E64A00" />
                  </linearGradient>
                  <linearGradient id="cableMetal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6D6D73" />
                    <stop offset="50%" stopColor="#2A2A2E" />
                    <stop offset="100%" stopColor="#4F4F55" />
                  </linearGradient>
                </defs>

                {/* Two armored braided input cables entering from left */}
                <path d="M-12 128 C 36 128, 70 118, 128 112" stroke="#1E1E22" strokeWidth="18" strokeLinecap="round" />
                <path d="M-12 128 C 36 128, 70 118, 128 112" stroke="#FF5500" strokeWidth="2.4" className="cable-pulse" />
                <path d="M-12 162 C 42 162, 82 146, 138 136" stroke="#29292E" strokeWidth="16" strokeLinecap="round" />
                <path d="M-12 162 C 42 162, 82 146, 138 136" stroke="#F4D35E" strokeWidth="1.8" strokeDasharray="8 16" className="cable-pulse" />

                {/* Metal connector collars */}
                <g transform="rotate(-8 132 114)">
                  <rect x="114" y="100" width="34" height="24" rx="4" fill="url(#cableMetal)" />
                  <rect x="130" y="99" width="6" height="26" fill="#FF5500" />
                </g>
                <g transform="rotate(-12 142 138)">
                  <rect x="124" y="126" width="32" height="22" rx="4" fill="url(#cableMetal)" />
                  <rect x="140" y="125" width="5" height="24" fill="#B5B5BC" />
                </g>

                {/* Ground contact shadow */}
                <ellipse cx="242" cy="196" rx="116" ry="20" fill="rgba(17,17,19,0.18)" />

                {/* Extruded cream industrial enclosure */}
                <path d="M148 92 L252 38 L352 78 L352 148 L244 202 L148 160 Z" fill="url(#casingSide)" />
                <path d="M148 92 L252 38 L352 78 L244 134 Z" fill="url(#casingTop)" stroke="#B7B2A8" strokeWidth="1" />

                {/* Red anodized cooling fins on left face */}
                {[0, 1, 2, 3].map((i) => (
                  <path
                    key={i}
                    d={`M${158 + i * 7} ${118 + i * 3} L${158 + i * 7} ${156 + i * 3}`}
                    stroke="#D9381E"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                ))}

                {/* Signal Orange recessed bezel plate */}
                <path d="M180 86 L252 50 L322 78 L248 118 Z" fill="url(#orangeBezel)" />
                <path d="M188 86 L252 54 L314 78 L248 112 Z" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="1" />

                {/* Metallic toggle switch stem + flip guard */}
                <ellipse cx="251" cy="84" rx="18" ry="10" fill="#B5B5BC" stroke="#5A5A60" strokeWidth="1.2" />
                <path d="M245 82 L257 82 L254 50 L248 50 Z" fill="#F4F4F6" stroke="#71717A" strokeWidth="1" />
                <circle cx="251" cy="48" r="7" fill="#E4E4E7" stroke="#52525B" strokeWidth="1" />

                {/* Translucent polycarbonate guard frame */}
                <path
                  d="M214 78 L252 59 L288 74 L288 94 L248 112 L214 98 Z"
                  fill="rgba(255,255,255,0.18)"
                  stroke="rgba(255,255,255,0.75)"
                  strokeWidth="1.2"
                />

                {/* Micro serial badge engraved on front right bevel */}
                <text
                  x="0"
                  y="0"
                  fill="#404047"
                  fontSize="8.5"
                  fontFamily="ui-monospace, monospace"
                  fontWeight="700"
                  letterSpacing="0.8"
                  transform="translate(258, 174) skewY(-26)"
                >
                  MR-01 // AI
                </text>
              </svg>
            </div>
          </div>

          <div className="hero-right-rail">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span>ARCH // V2</span>
              <span className="sq-dot" aria-hidden="true" />
            </div>
            <div>
              <div style={{ color: 'var(--ink-primary)', fontWeight: 600 }}>AI · DATA · CLOUD</div>
              <div style={{ marginTop: '0.2rem' }}>PYTORCH · SQL · AWS</div>
            </div>
          </div>
        </div>

        {/* Diagonal hatched wireframe band slicing through the hero */}
        <div className="hero-hatch-wrap">
          <div className="hatch-band" aria-hidden="true" />
        </div>

        <div className="hero-bottom-grid">
          <div className="split-cta-cell">
            <a href="#projects" className="split-cta">
              <span className="split-cta-plus" aria-hidden="true">
                +
              </span>
              <span className="split-cta-text">
                <span className="split-cta-main">Explore my work</span>
                <span className="split-cta-sub">08 Projects · Case Studies</span>
              </span>
            </a>
          </div>

          <div className="hero-headline-lower">
            <div className="display-wide">
              Human
              <br />
              Readable
            </div>
            <div className="hero-micro-links">
              <a href="#contact">
                <span>Get in touch</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Mohammad Rehan on GitHub (opens in new tab)"
              >
                <GitHubMark width={13} height={13} />
                <span>GitHub</span>
              </a>
              <a
                href={SITE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Mohammad Rehan on LinkedIn (opens in new tab)"
              >
                <LinkedInMark width={13} height={13} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="hero-meta-corner">
            <span>25.2°N · 55.3°E</span>
            <span className="sq-dot" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
