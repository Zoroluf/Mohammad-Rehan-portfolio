import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../../site.config';
import { TECHNICAL_EXPERTISE } from '../data/profile';
import { useReveal } from '../hooks/useReveal';

interface WorkbenchStep {
  code: string;
  label: string;
  title: string;
  description: string;
  skills: string[];
  activeRoutes: number[];
  activeCube: number;
}

const STEPS: WorkbenchStep[] = [
  {
    code: '01',
    label: '[01 // AI & ML]',
    title: 'Train compact, leak-free models.',
    description:
      'Built computer vision CNNs in PyTorch with training-only normalization, data augmentation, and structured validation vs official test evaluation.',
    skills: ['PyTorch', 'scikit-learn', 'CNNs', 'Computer vision', 'NumPy'],
    activeRoutes: [0, 1],
    activeCube: 0,
  },
  {
    code: '02',
    label: '[02 // DATA]',
    title: 'Turn raw feeds into clean SQL & ETL.',
    description:
      'Engineered Python and SQL pipelines combining POS and feedback datasets, powering Power BI dashboards and margin/return SQL analyses.',
    skills: ['Python', 'SQL', 'Pandas', 'ETL', 'Power BI', 'Seaborn'],
    activeRoutes: [0, 2, 3],
    activeCube: 1,
  },
  {
    code: '03',
    label: '[03 // CLOUD]',
    title: 'Provision resilient AWS infrastructure.',
    description:
      'Deployed EC2 workloads on Amazon Linux, Apache, and MySQL inside custom VPCs with public/private subnets, route tables, IGW, NAT, S3, IAM, RDS, and CloudWatch.',
    skills: ['AWS EC2', 'VPC', 'S3 / IAM', 'RDS', 'CloudWatch', 'Linux'],
    activeRoutes: [1, 2, 4],
    activeCube: 2,
  },
  {
    code: '04',
    label: '[04 // AGENTS]',
    title: 'Automate workflows with RAG & LLMs.',
    description:
      'Designed intent-classified RAG guidance grounded in internal docs, plus six n8n workflows feeding forecasts, risk flags, reports, and a voice agent.',
    skills: ['RAG', 'LLMs', 'Prompt engineering', 'n8n', 'REST APIs'],
    activeRoutes: [1, 3, 4],
    activeCube: 3,
  },
  {
    code: '05',
    label: '[05 // SHIP]',
    title: 'Deliver responsive full-stack interfaces.',
    description:
      'Built React, TypeScript, and FastAPI applications with WebSocket live notifications, Cloudflare Worker proxies, and automated GitHub Actions deployments.',
    skills: ['React', 'TypeScript', 'FastAPI', 'WebSocket', 'Cloudflare Workers', 'GitHub Actions'],
    activeRoutes: [0, 1, 2, 3, 4],
    activeCube: 4,
  },
];

// Isometric cube positions (center x, y, label)
const CUBES = [
  { x: 115, y: 120, label: 'AI / ML' },
  { x: 265, y: 92, label: 'DATA' },
  { x: 205, y: 175, label: 'AWS VPC' },
  { x: 115, y: 248, label: 'AGENTS' },
  { x: 285, y: 238, label: 'WEB UI' },
];

const ROUTES = [
  'M115 120 L165 148 L205 175',
  'M265 92 L235 135 L205 175',
  'M115 120 L115 248',
  'M205 175 L155 215 L115 248',
  'M205 175 L245 208 L285 238',
];

export function Workbench() {
  const [idx, setIdx] = useState(0);
  const { ref: triptychRef, visible: triptychVisible } = useReveal<HTMLDivElement>(0.18);
  const step = STEPS[idx];

  return (
    <>
      <section id="platform" className="workbench-band" aria-labelledby="skills-heading">
        <div className="shell">
          <div className="stack-strip-head">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
              <span className="sq-dot" aria-hidden="true" />
              <span id="skills-heading" className="mono-label">
                Skills &amp; Interactive Stack Workbench
              </span>
            </div>
            <span className="mono-label" style={{ color: 'var(--ink-muted)' }}>
              Click any layer to inspect routing
            </span>
          </div>

          <div className="workbench-grid">
            {/* Left Sidebar Tabs */}
            <div className="wb-sidebar">
              <div className="wb-tabs" role="tablist" aria-label="Skill domain layers">
                {STEPS.map((s, i) => (
                  <button
                    key={s.code}
                    type="button"
                    role="tab"
                    aria-selected={idx === i}
                    className={`wb-tab${idx === i ? ' is-active' : ''}`}
                    onClick={() => setIdx(i)}
                  >
                    <span>{s.label}</span>
                    <span className="wb-tab-dot" aria-hidden="true" />
                  </button>
                ))}
              </div>

              <div className="wb-sidebar-foot">
                <div>Explore the underlying code and infrastructure projects on GitHub.</div>
                <a
                  href={SITE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>Visit GitHub</span>
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Center Interactive Isometric 5-Cube Diagram */}
            <div className="wb-stage">
              <svg
                viewBox="0 0 400 320"
                fill="none"
                role="img"
                aria-label={`Isometric architecture diagram highlighting ${step.label} connections`}
                style={{ width: '100%', maxWidth: '430px' }}
              >
                {/* Pale orange isometric hatched floor diamond */}
                <polygon
                  points="200,48 358,158 200,294 42,158"
                  fill="rgba(255,85,0,0.04)"
                  stroke="rgba(255,85,0,0.22)"
                  strokeWidth="1"
                />

                {/* Base inactive circuit grid lines */}
                {ROUTES.map((d, rIdx) => (
                  <path key={`base-${rIdx}`} d={d} stroke="#C7C7CE" strokeWidth="1.5" />
                ))}

                {/* Active Signal Orange circuit traces (re-keyed to replay draw animation!) */}
                {step.activeRoutes.map((rIdx) => (
                  <path
                    key={`${step.code}-${rIdx}`}
                    d={ROUTES[rIdx]}
                    stroke="#FF5500"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="iso-route"
                  />
                ))}

                {/* Isometric Module Cubes */}
                {CUBES.map((c, cIdx) => {
                  const isActive = step.activeCube === cIdx;
                  return (
                    <g key={c.label} transform={`translate(${c.x}, ${c.y})`}>
                      {/* Shadow */}
                      <ellipse cx="0" cy="24" rx="34" ry="12" fill="rgba(17,17,19,0.12)" />
                      {/* Left face */}
                      <polygon
                        points="-34,0 0,18 0,34 -34,16"
                        fill={isActive ? '#262629' : '#D5D2CA'}
                      />
                      {/* Right face */}
                      <polygon
                        points="34,0 0,18 0,34 34,16"
                        fill={isActive ? '#141416' : '#C3C0B7'}
                      />
                      {/* Orange middle accent strip */}
                      <polygon
                        points="-34,6 0,24 0,28 -34,10"
                        fill="#FF5500"
                        opacity={isActive ? 1 : 0.65}
                      />
                      <polygon
                        points="34,6 0,24 0,28 34,10"
                        fill="#D94800"
                        opacity={isActive ? 1 : 0.65}
                      />
                      {/* Top face */}
                      <polygon
                        points="0,-18 34,0 0,18 -34,0"
                        fill={isActive ? '#FF5500' : '#F4F3EF'}
                        stroke={isActive ? '#FF5500' : '#BDB9AF'}
                        strokeWidth="1"
                      />
                      <text
                        y="3"
                        textAnchor="middle"
                        fontSize="7.8"
                        fontWeight="700"
                        fontFamily="ui-monospace, monospace"
                        fill={isActive ? '#FFFFFF' : '#262629'}
                      >
                        {c.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Right Spec Card Panel */}
            <div className="wb-panel">
              <div className="wb-counter">
                {step.code} <span>/ 0{STEPS.length}</span>
              </div>

              <div>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span className="sq-dot" aria-hidden="true" />
                  <span className="mono-label">{step.label}</span>
                </div>
                <h3 className="display-wide wb-card-title">{step.title}</h3>
                <p className="wb-card-desc">{step.description}</p>
                <div className="wb-pills">
                  {step.skills.map((sk) => (
                    <span key={sk} className="wb-pill">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Explicit Technical Expertise Matrix requested by user */}
          <div className="expertise-bar" aria-label="Technical expertise matrix">
            <div className="expertise-head">
              <span className="sq-dot" aria-hidden="true" />
              <span className="mono-label">Technical Expertise</span>
            </div>
            <div className="expertise-grid">
              {TECHNICAL_EXPERTISE.map((tech, i) => (
                <div key={tech} className="expertise-cell">
                  <span className="expertise-idx">{String(i + 1).padStart(2, '0')}</span>
                  <span className="expertise-name">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Architecture Header + Dark Exploded Core Cube Stage (Frame 6) */}
      <section className="workbench-band" aria-labelledby="arch-heading">
        <div className="shell">
          <div className="arch-header-band">
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
              <span className="sq-dot" aria-hidden="true" />
              <span className="mono-label">Work Showcase</span>
            </div>
            <h2 id="arch-heading" className="display-wide arch-title">
              08 Engineering Projects
            </h2>
            <p className="arch-lead">
              Environmental AI, computer vision, sustainability agents, RAG
              guidance, analytics pipelines, full-stack systems, and road safety.
            </p>
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="arch-link"
              aria-label="Visit Mohammad Rehan's GitHub profile (opens in new tab)"
            >
              <span>Visit my GitHub profile</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="hatch-band--dark exploded-stage" title="Hover to inspect exploded core">
            <svg
              viewBox="0 0 380 230"
              fill="none"
              role="img"
              aria-label="Exploded isometric architecture cube with a Signal Orange inner core symbolizing AI models inside cloud infrastructure."
              style={{ width: 'min(360px, 84vw)' }}
            >
              {/* Glowing inner Signal Orange core cube */}
              <g className="cube-core">
                <polygon points="190,82 232,104 190,126 148,104" fill="#FF6E24" />
                <polygon points="148,104 190,126 190,168 148,146" fill="#E64B00" />
                <polygon points="232,104 190,126 190,168 232,146" fill="#B83B00" />
              </g>
              {/* Outer shell left wall */}
              <g className="cube-side-l">
                <polygon points="116,102 184,138 184,196 116,160" fill="#232327" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
              </g>
              {/* Outer shell right wall */}
              <g className="cube-side-r">
                <polygon points="264,102 196,138 196,196 264,160" fill="#18181B" stroke="rgba(255,255,255,0.55)" strokeWidth="1.2" />
              </g>
              {/* Floating top wireframe lid */}
              <g className="cube-lid">
                <polygon points="190,34 264,74 190,112 116,74" fill="rgba(34,34,38,0.88)" stroke="rgba(255,255,255,0.72)" strokeWidth="1.3" />
                <line x1="190" y1="34" x2="190" y2="112" stroke="rgba(255,255,255,0.16)" />
                <line x1="116" y1="74" x2="264" y2="74" stroke="rgba(255,255,255,0.16)" />
              </g>
            </svg>
          </div>

          {/* Frames 7–8 Dark-to-Light Pipeline Triptych: INGEST -> MODEL -> DEPLOY */}
          <div
            ref={triptychRef}
            className={`triptych-grid${triptychVisible ? ' is-visible' : ''}`}
          >
            <article className="triptych-card triptych-card--ingest">
              <div className="triptych-head">
                <span className="display-wide">Ingest</span>
                <span className="sq-dot" aria-hidden="true" />
              </div>
              <svg viewBox="0 0 260 120" fill="none" aria-hidden="true">
                {[18, 46, 74, 102, 130, 158, 186, 214].map((x, i) => (
                  <g key={x}>
                    <rect x={x} y={18 + (i % 3) * 14} width="18" height={54 - (i % 2) * 14} fill={i % 3 === 0 ? '#F4F4F6' : '#52525B'} />
                    {i % 2 === 0 && <rect x={x} y="92" width="18" height="4" fill="#FF5500" />}
                  </g>
                ))}
              </svg>
              <p className="triptych-desc">
                Pull structured POS records, feedback tables, image datasets, and
                internal policy documents through repeatable ETL and ingestion workflows.
              </p>
            </article>

            <article className="triptych-card triptych-card--model">
              <div className="triptych-head">
                <span className="display-wide">Model</span>
                <span className="sq-dot sq-dot--dark" aria-hidden="true" />
              </div>
              <svg viewBox="0 0 260 120" fill="none" aria-hidden="true">
                <path className="triptych-branch" d="M36 60 H224 M74 28 V92 M186 28 V92" stroke="#1C1C1E" strokeWidth="1.2" />
                {[
                  { x: 18, y: 18, w: 68, t: 'PYTORCH' },
                  { x: 174, y: 18, w: 68, t: 'RAG / LLM' },
                  { x: 96, y: 49, w: 68, t: 'PIPELINE' },
                  { x: 18, y: 82, w: 68, t: 'SQL BI' },
                  { x: 174, y: 82, w: 68, t: 'INTENT' },
                ].map((n) => (
                  <g key={n.t}>
                    <rect x={n.x} y={n.y} width={n.w} height="22" fill="#F8F8F8" stroke="#1C1C1E" strokeWidth="1" />
                    <rect x={n.x} y={n.y} width="5" height="22" fill="#FF5500" />
                    <text x={n.x + n.w / 2 + 2} y={n.y + 14} textAnchor="middle" fontSize="7.4" fontFamily="ui-monospace, monospace" fontWeight="600" fill="#1C1C1E">
                      {n.t}
                    </text>
                  </g>
                ))}
              </svg>
              <p className="triptych-desc">
                Apply CNNs, z-score normalization, RAG retrieval tuning, and SQL
                margin analysis with transparent validation vs test reporting.
              </p>
            </article>

            <article className="triptych-card triptych-card--deploy">
              <div className="triptych-head">
                <span className="display-wide">Deploy</span>
                <span className="sq-dot" aria-hidden="true" />
              </div>
              <svg viewBox="0 0 260 120" fill="none" aria-hidden="true">
                {[
                  [56, 22], [130, 14], [204, 24],
                  [46, 70], [214, 72],
                  [78, 104], [182, 104],
                ].map(([tx, ty], i) => (
                  <g key={i}>
                    <line className="triptych-branch" x1="130" y1="60" x2={tx} y2={ty} stroke="#A1A1AA" strokeWidth="1.2" />
                    <rect x={tx - 6} y={ty - 6} width="12" height="12" fill="#E4E4E7" stroke="#52525B" strokeWidth="1" />
                  </g>
                ))}
                {/* Central Signal Orange isometric cube */}
                <polygon points="130,42 152,54 130,66 108,54" fill="#FF7128" />
                <polygon points="108,54 130,66 130,84 108,72" fill="#E64A00" />
                <polygon points="152,54 130,66 130,84 152,72" fill="#B83B00" />
              </svg>
              <p className="triptych-desc">
                Ship through AWS EC2/VPC/RDS, Cloudflare Workers, n8n automations,
                WebSocket streams, React dashboards, and GitHub Actions CI/CD.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
