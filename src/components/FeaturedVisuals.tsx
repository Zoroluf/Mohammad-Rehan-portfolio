import type { ProjectItem } from '../data/projects';

function PipelineRibbon({ steps }: { steps: string[] }) {
  return (
    <div className="ex-pipeline" role="list" aria-label="System pipeline flow">
      {steps.map((step, i) => (
        <div key={step} className="ex-pipeline-step" role="listitem">
          <span className="ex-pipe-idx">0{i + 1}</span>
          <span className="ex-pipe-label">{step}</span>
          {i < steps.length - 1 && (
            <span className="ex-pipe-arrow" aria-hidden="true">→</span>
          )}
        </div>
      ))}
    </div>
  );
}

const FEATURE_PATTERN: Array<'base' | 'mid' | 'hi' | 'warm'> = [
  'base', 'mid', 'hi', 'mid', 'base',
  'mid', 'hi', 'warm', 'hi', 'mid',
  'hi', 'warm', 'hi', 'mid', 'hi',
  'mid', 'hi', 'mid', 'hi', 'base',
  'base', 'mid', 'hi', 'base', 'mid',
];

/* 01 — AQUIFER AI */
function AquiferVisual({ project }: { project: ProjectItem }) {
  const endpoints = [
    'GET /dashboard',
    'GET /map',
    'GET /forecast',
    'POST /simulate',
    'GET /contamination',
    'POST /chat',
    'POST /voice',
    'GET /report',
    'GET /alerts',
  ];

  return (
    <div className="case-stage case-stage--hydro">
      <div className="case-stage-bar">
        <span>AL DHAFRA · ABU DHABI, UAE · HYDRO INTELLIGENCE</span>
        <span className="sim-badge">Simulated demo mode</span>
      </div>

      {project.pipeline && <PipelineRibbon steps={project.pipeline} />}

      <svg
        viewBox="0 0 680 210"
        fill="none"
        role="img"
        aria-label="AQUIFER AI architecture diagram connecting groundwater data, six n8n workflows, Cloudflare Worker proxy, nine REST APIs, React TypeScript dashboard, and phone voice assistant."
      >
        <g stroke="#38BDF8" strokeOpacity="0.22" strokeWidth="1.2">
          <path className="aquifer-contour" d="M-10 176 C 145 138, 260 206, 390 162 C 505 122, 598 176, 690 148" />
          <path className="aquifer-contour" d="M-10 196 C 160 162, 286 216, 412 180 C 520 150, 610 196, 690 174" />
        </g>
        <g stroke="#FF5500" strokeWidth="2.1">
          <path className="aquifer-flow" d="M148 92 L202 92" />
          <path className="aquifer-flow" d="M352 92 L398 92" />
          <path className="aquifer-flow" d="M484 72 L526 52" />
          <path className="aquifer-flow" d="M484 112 L526 132" />
        </g>

        <g transform="translate(18, 60)">
          <rect width="130" height="64" fill="#131C26" stroke="rgba(56,189,248,0.5)" />
          <rect width="5" height="64" fill="#38BDF8" />
          <text x="68" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="ui-monospace, monospace">GROUNDWATER</text>
          <text x="68" y="45" textAnchor="middle" fill="#7DD3FC" fontSize="7.8" fontFamily="ui-monospace, monospace">GEOJSON + FEEDS</text>
        </g>

        <g transform="translate(202, 48)">
          <rect width="150" height="88" fill="#1C1C1E" stroke="#FF5500" strokeWidth="1.5" />
          <text x="75" y="31" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="ui-monospace, monospace">6 n8n</text>
          <text x="75" y="47" textAnchor="middle" fill="#FF5500" fontSize="9.2" fontWeight="600" fontFamily="ui-monospace, monospace">WORKFLOWS</text>
          <text x="75" y="65" textAnchor="middle" fill="#C4C4CC" fontSize="7.5" fontFamily="ui-monospace, monospace">INGEST · RISK · RPT</text>
        </g>

        <g transform="translate(398, 58)">
          <rect width="86" height="68" fill="#FF5500" />
          <text x="43" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace">CF</text>
          <text x="43" y="42" textAnchor="middle" fill="#FFFFFF" fontSize="8.6" fontWeight="600" fontFamily="ui-monospace, monospace">WORKER</text>
          <text x="43" y="55" textAnchor="middle" fill="#FFE0CC" fontSize="6.8" fontFamily="ui-monospace, monospace">CORS/KEYS</text>
        </g>

        <g transform="translate(526, 22)">
          <rect width="136" height="58" fill="#131C26" stroke="rgba(255,255,255,0.28)" />
          <text x="68" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace">DASHBOARD</text>
          <text x="68" y="42" textAnchor="middle" fill="#7DD3FC" fontSize="7.6" fontFamily="ui-monospace, monospace">REACT · TS · 9 APIS</text>
        </g>

        <g transform="translate(526, 104)">
          <rect width="136" height="58" fill="#131C26" stroke="rgba(255,85,0,0.65)" />
          <text x="68" y="26" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="ui-monospace, monospace">VOICE AGENT</text>
          <text x="68" y="42" textAnchor="middle" fill="#FFB199" fontSize="7.6" fontFamily="ui-monospace, monospace">PHONE WORKFLOW</text>
        </g>
      </svg>

      <div className="endpoint-grid" aria-label="AQUIFER AI REST API endpoints">
        {endpoints.map((ep) => (
          <span key={ep} className="endpoint-chip">
            {ep}
          </span>
        ))}
      </div>
    </div>
  );
}

/* 02 — Tiny ImageNet */
function VisionVisual({ project }: { project: ProjectItem }) {
  const comparison = project.modelComparison;

  return (
    <div className="case-stage case-stage--pos">
      <div className="case-stage-bar">
        <span>PYTORCH · 10-CLASS TINY IMAGENET</span>
        <span className="auto-badge">Validation vs official test</span>
      </div>

      <div className="vision-grid">
        <div>
          <div className="imagenet-top" style={{ marginBottom: 0 }}>
            <div
              className="feature-mosaic"
              role="img"
              aria-label="Abstract 5 by 5 CNN feature-map grid motif representing 10-class image classification activations."
            >
              {FEATURE_PATTERN.map((tone, idx) => (
                <span
                  key={idx}
                  className={`feature-cell${tone !== 'base' ? ` feature-cell--${tone}` : ''}`}
                  style={{ ['--cell-delay' as string]: `${(idx % 5) * 30 + Math.floor(idx / 5) * 18}ms` }}
                  aria-hidden="true"
                />
              ))}
            </div>

            <div>
              <div className="param-big">1.18M</div>
              <div className="mono-label">14× fewer vs 16.8M model</div>
              <div className="mono-label" style={{ marginTop: '0.25rem', color: 'var(--ink-muted)' }}>
                4,500 / 500 stratified split
              </div>
              <div className="mono-label" style={{ marginTop: '0.2rem', color: 'var(--ink-muted)' }}>
                Training-only z-score stats
              </div>
            </div>
          </div>
        </div>

        {comparison && (
          <figure className="metric-chart" aria-labelledby="imagenet-chart-caption">
            <figcaption id="imagenet-chart-caption" className="metric-chart-caption">
              <span>{comparison.caption}</span>
              <span>%</span>
            </figcaption>

            {comparison.metrics.map((m) => (
              <div key={m.label} className="metric-row">
                <div className="metric-row-top">
                  <div>
                    <span className="metric-name">{m.label}</span>
                    <span
                      className={`metric-split${m.split === 'Official Test' ? ' metric-split--test' : ''}`}
                    >
                      {m.split}
                    </span>
                  </div>
                  <span className="metric-pct">{m.accuracy.toFixed(1)}%</span>
                </div>
                <div
                  className="metric-track"
                  role="meter"
                  aria-label={`${m.label} (${m.split} accuracy)`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={m.accuracy}
                >
                  <div
                    className={`metric-fill${m.split === 'Official Test' ? ' metric-fill--orange' : ''}`}
                    style={{ width: `${m.accuracy}%` }}
                  />
                </div>
              </div>
            ))}
          </figure>
        )}
      </div>
    </div>
  );
}

/* 03 — GreenVenture */
function GreenVentureVisual({ project }: { project: ProjectItem }) {
  return (
    <div className="case-stage case-stage--green">
      <div className="case-stage-bar">
        <span>AI TECH FEST 2026 · CHALLENGE 3 (“BEYOND WASTE”)</span>
        <span className="green-badge">Verified n8n Cloud architecture</span>
      </div>

      {project.pipeline && <PipelineRibbon steps={project.pipeline} />}

      <div className="green-grid">
        <svg
          viewBox="0 0 380 205"
          fill="none"
          role="img"
          aria-label="GreenVenture agentic workflow diagram connecting voice input, clarifying questions, Dubai/UAE tariff lookup, deterministic financial and environmental models, green upgrades, and live KPI report."
        >
          <g stroke="rgba(52, 211, 153, 0.2)" strokeWidth="0.9">
            <path d="M0 52 H380 M0 105 H380 M0 158 H380" />
            <path d="M95 0 V205 M190 0 V205 M285 0 V205" />
          </g>
          <g stroke="#34D399" strokeWidth="1.6">
            <path className="aquifer-flow" d="M88 54 H140 V105 H158" />
            <path className="aquifer-flow" d="M88 156 H140 V105" />
            <path className="aquifer-flow" d="M242 105 H278" />
          </g>
          <g transform="translate(10, 32)">
            <rect width="78" height="44" fill="#0E2019" stroke="#34D399" />
            <text x="39" y="20" textAnchor="middle" fill="#ECFDF5" fontSize="7.4" fontWeight="700" fontFamily="ui-monospace, monospace">VOICE/CHAT</text>
            <text x="39" y="32" textAnchor="middle" fill="#6EE7B7" fontSize="6.4" fontFamily="ui-monospace, monospace">STT / TTS</text>
          </g>
          <g transform="translate(10, 134)">
            <rect width="78" height="44" fill="#0E2019" stroke="rgba(110,231,183,0.45)" />
            <text x="39" y="20" textAnchor="middle" fill="#ECFDF5" fontSize="7.4" fontWeight="700" fontFamily="ui-monospace, monospace">UAE FACTS</text>
            <text x="39" y="32" textAnchor="middle" fill="#6EE7B7" fontSize="6.4" fontFamily="ui-monospace, monospace">TARIFFS/CO₂</text>
          </g>
          <g transform="translate(158, 62)">
            <rect width="84" height="86" fill="#0D291F" stroke="#34D399" strokeWidth="1.5" />
            <text x="42" y="30" textAnchor="middle" fill="#FFFFFF" fontSize="8.2" fontWeight="700" fontFamily="ui-monospace, monospace">AI AGENT</text>
            <text x="42" y="45" textAnchor="middle" fill="#FF5500" fontSize="6.8" fontWeight="700" fontFamily="ui-monospace, monospace">n8n CLOUD</text>
            <text x="42" y="61" textAnchor="middle" fill="#A7F3D0" fontSize="6.2" fontFamily="ui-monospace, monospace">2–3 QUESTIONS</text>
            <text x="42" y="73" textAnchor="middle" fill="#A7F3D0" fontSize="6.2" fontFamily="ui-monospace, monospace">JS MODELLING</text>
          </g>
          <g transform="translate(278, 36)">
            <rect width="92" height="58" fill="#0E2019" stroke="#FF5500" />
            <text x="46" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="7.2" fontWeight="700" fontFamily="ui-monospace, monospace">LOW / LIKELY</text>
            <text x="46" y="36" textAnchor="middle" fill="#FF9966" fontSize="7.2" fontWeight="700" fontFamily="ui-monospace, monospace">/ HIGH MODEL</text>
            <text x="46" y="49" textAnchor="middle" fill="#D1D5DB" fontSize="6" fontFamily="ui-monospace, monospace">DETERMINISTIC</text>
          </g>
          <g transform="translate(278, 114)">
            <rect width="92" height="58" fill="#0E2019" stroke="#34D399" />
            <text x="46" y="24" textAnchor="middle" fill="#ECFDF5" fontSize="7.4" fontWeight="700" fontFamily="ui-monospace, monospace">LIVE KPI</text>
            <text x="46" y="36" textAnchor="middle" fill="#6EE7B7" fontSize="7.2" fontFamily="ui-monospace, monospace">SCORECARD</text>
            <text x="46" y="49" textAnchor="middle" fill="#A7F3D0" fontSize="6" fontFamily="ui-monospace, monospace">4s AUTO-REFRESH</text>
          </g>
        </svg>

        <div className="green-spec-cards">
          <div className="green-mini-card">
            <span className="green-mini-k">CLARIFICATION</span>
            <strong>2–3 Targeted Qs</strong>
            <span>Refines business idea via voice or text</span>
          </div>
          <div className="green-mini-card">
            <span className="green-mini-k">SCENARIOS</span>
            <strong>Low / Likely / High</strong>
            <span>Deterministic JS financial &amp; emission math</span>
          </div>
          <div className="green-mini-card">
            <span className="green-mini-k">TRADE-OFFS</span>
            <strong>Green Upgrades</strong>
            <span>Profitable sustainability alternatives</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 04 — RAG Customer Support Agent */
function RagVisual() {
  return (
    <div className="case-stage case-stage--pos">
      <div className="case-stage-bar">
        <span>RAG ARCHITECTURE DIAGRAM</span>
        <span className="auto-badge">Intent + policy retrieval</span>
      </div>

      <svg
        viewBox="0 0 540 205"
        fill="none"
        role="img"
        aria-label="RAG architecture diagram linking internal policy documents, intent classification and retrieval, and policy-compliant answer generation."
      >
        <g stroke="#1C1C1E" strokeOpacity="0.48" strokeWidth="1.5">
          <path className="rag-edge" d="M150 44 H190 V99 H222" />
          <path className="rag-edge" d="M150 99 H222" />
          <path className="rag-edge" d="M150 154 H190 V99" />
          <path className="rag-edge" d="M350 99 H392" />
        </g>
        {[
          { y: 24, label: 'POLICY DOCS' },
          { y: 79, label: 'RUNBOOKS' },
          { y: 134, label: 'INTERNAL FAQS' },
        ].map((doc) => (
          <g key={doc.label} transform={`translate(18, ${doc.y})`}>
            <rect className="rag-node rag-node--doc" width="132" height="40" fill="#EAEAEA" stroke="#1C1C1E" strokeWidth="1.1" />
            <text x="66" y="24" textAnchor="middle" fill="#1C1C1E" fontSize="9" fontWeight="600" fontFamily="ui-monospace, monospace">
              {doc.label}
            </text>
          </g>
        ))}
        <g transform="translate(222, 54)">
          <rect className="rag-node rag-node--intent" width="128" height="90" fill="#EAEAEA" stroke="#1C1C1E" strokeWidth="1.4" />
          <text className="rag-node--intent-txt" x="64" y="36" textAnchor="middle" fill="#1C1C1E" fontSize="9.6" fontWeight="700" fontFamily="ui-monospace, monospace">INTENT &amp;</text>
          <text className="rag-node--intent-txt" x="64" y="51" textAnchor="middle" fill="#1C1C1E" fontSize="9.6" fontWeight="700" fontFamily="ui-monospace, monospace">RETRIEVAL</text>
          <text className="rag-node--intent-txt" x="64" y="69" textAnchor="middle" fill="#787882" fontSize="7.2" fontFamily="ui-monospace, monospace">PROMPT TUNING</text>
        </g>
        <g transform="translate(392, 58)">
          <rect className="rag-node rag-node--response" width="130" height="82" fill="#FFFFFF" stroke="#FF5500" strokeWidth="1.6" />
          <text className="rag-node--response-txt" x="65" y="36" textAnchor="middle" fill="#1C1C1E" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace">GROUNDED</text>
          <text className="rag-node--response-txt" x="65" y="51" textAnchor="middle" fill="#1C1C1E" fontSize="9.5" fontWeight="700" fontFamily="ui-monospace, monospace">ANSWER</text>
          <text className="rag-node--response-txt" x="65" y="67" textAnchor="middle" fill="#FF5500" fontSize="7.2" fontFamily="ui-monospace, monospace">POLICY-COMPLIANT</text>
        </g>
      </svg>
    </div>
  );
}

/* 05 — Student Feedback & Restaurant Analytics Dashboards */
function AnalyticsVisual() {
  const bars = [
    { x: 44, h: 48, cls: 'analytics-bar--1', fill: '#BDBDC6' },
    { x: 88, h: 72, cls: 'analytics-bar--2', fill: '#888891' },
    { x: 132, h: 60, cls: 'analytics-bar--3', fill: '#52525B' },
    { x: 176, h: 92, cls: 'analytics-bar--4', fill: '#1C1C1E' },
    { x: 220, h: 108, cls: 'analytics-bar--5', fill: '#FF5500' },
  ];

  return (
    <div className="case-stage case-stage--pos">
      <div className="case-stage-bar">
        <span>ETL &amp; BI ARCHITECTURE DIAGRAM</span>
        <span className="auto-badge">SQL · Power BI · WebSocket</span>
      </div>

      <svg
        viewBox="0 0 540 205"
        fill="none"
        role="img"
        aria-label="Analytics architecture diagram showing SQL and Power BI visual layers alongside WebSocket notifications, ETL pipelines, and margin and returns SQL analysis."
      >
        <rect x="14" y="16" width="272" height="172" fill="#EAEAEA" stroke="#1C1C1E" strokeWidth="1.1" />
        <text x="30" y="38" fill="#595960" fontSize="8" fontFamily="ui-monospace, monospace" fontWeight="600">
          SQL · POWER BI LAYER
        </text>
        <g stroke="#C7C7CE">
          <path d="M30 162H270M30 126H270M30 90H270M30 54H270" />
        </g>
        {bars.map((b) => (
          <rect key={b.x} className={`analytics-bar ${b.cls}`} x={b.x} y={162 - b.h} width="26" height={b.h} fill={b.fill} />
        ))}
        <path d="M57 114 L101 92 L145 102 L189 72 L233 50" stroke="#FF5500" strokeWidth="2" strokeLinecap="round" />

        <g transform="translate(304, 24)">
          <rect width="220" height="44" fill="#FFFFFF" stroke="#1C1C1E" strokeWidth="1.1" />
          <rect width="5" height="44" fill="#FF5500" />
          <text x="16" y="20" fill="#1C1C1E" fontSize="9.2" fontWeight="700" fontFamily="ui-monospace, monospace">WEBSOCKET STREAM</text>
          <text x="16" y="34" fill="#595960" fontSize="7.5" fontFamily="ui-monospace, monospace">TEAMS &amp; PARENT UPDATES</text>
        </g>
        <g transform="translate(304, 80)">
          <rect width="220" height="44" fill="#EAEAEA" stroke="#1C1C1E" strokeWidth="1.1" />
          <rect width="5" height="44" fill="#1C1C1E" />
          <text x="16" y="20" fill="#1C1C1E" fontSize="9.2" fontWeight="700" fontFamily="ui-monospace, monospace">ETL PIPELINES</text>
          <text x="16" y="34" fill="#595960" fontSize="7.5" fontFamily="ui-monospace, monospace">POS + FEEDBACK RECORDS</text>
        </g>
        <g transform="translate(304, 136)">
          <rect width="220" height="44" fill="#1C1C1E" />
          <text x="16" y="20" fill="#FFFFFF" fontSize="9.2" fontWeight="700" fontFamily="ui-monospace, monospace">MARGIN &amp; RETURNS SQL</text>
          <text x="16" y="34" fill="#FF5500" fontSize="7.5" fontFamily="ui-monospace, monospace">MENU INSIGHT ANALYSIS</text>
        </g>
      </svg>
    </div>
  );
}

/* 06 — Restaurant Management System */
function RestaurantPosVisual() {
  return (
    <div className="case-stage case-stage--pos">
      <div className="case-stage-bar">
        <span>REACT.JS · FASTAPI · SQL</span>
        <span className="auto-badge">Verified CV architecture</span>
      </div>

      <svg
        viewBox="0 0 560 214"
        fill="none"
        role="img"
        aria-label="Relational SQL and FastAPI restaurant management diagram linking login, menu management, coupon codes, order processing, and automatic billing."
      >
        <g stroke="#1C1C1E" strokeOpacity="0.45" strokeWidth="1.5">
          <path className="rag-edge" d="M126 60 H164 V108 H196" />
          <path className="rag-edge" d="M126 156 H164 V108" />
          <path className="rag-edge" d="M352 108 H392" />
        </g>

        <g transform="translate(18, 32)">
          <rect className="pos-node" width="108" height="56" fill="#FFFFFF" stroke="#1C1C1E" strokeWidth="1.2" />
          <rect width="108" height="18" fill="#1C1C1E" />
          <text x="10" y="12.5" fill="#FFFFFF" fontSize="7.4" fontFamily="ui-monospace, monospace" fontWeight="700">AUTH / LOGIN</text>
          <text x="10" y="34" fill="#595960" fontSize="7.4" fontFamily="ui-monospace, monospace">user_id · role</text>
          <text x="10" y="47" fill="#595960" fontSize="7.4" fontFamily="ui-monospace, monospace">session auth</text>
        </g>

        <g transform="translate(18, 128)">
          <rect className="pos-node" width="108" height="56" fill="#FFFFFF" stroke="#1C1C1E" strokeWidth="1.2" />
          <rect width="108" height="18" fill="#FF5500" />
          <text x="10" y="12.5" fill="#FFFFFF" fontSize="7.4" fontFamily="ui-monospace, monospace" fontWeight="700">MENU &amp; COUPONS</text>
          <text x="10" y="34" fill="#595960" fontSize="7.4" fontFamily="ui-monospace, monospace">item_id · price</text>
          <text x="10" y="47" fill="#595960" fontSize="7.4" fontFamily="ui-monospace, monospace">coupon_code %</text>
        </g>

        <g transform="translate(196, 60)">
          <rect className="pos-node-core" width="156" height="96" fill="#1C1C1E" />
          <rect width="156" height="4" fill="#FF5500" />
          <text x="78" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" fontFamily="ui-monospace, monospace">FASTAPI ORDERS</text>
          <text x="78" y="52" textAnchor="middle" fill="#FF5500" fontSize="8" fontFamily="ui-monospace, monospace">REST API LAYER</text>
          <text x="78" y="68" textAnchor="middle" fill="#C4C4CC" fontSize="7.4" fontFamily="ui-monospace, monospace">Coupon validation</text>
          <text x="78" y="82" textAnchor="middle" fill="#C4C4CC" fontSize="7.4" fontFamily="ui-monospace, monospace">SQL persistence</text>
        </g>

        <g transform="translate(392, 72)">
          <rect width="150" height="72" fill="#FFFFFF" stroke="#FF5500" strokeWidth="1.6" />
          <text x="14" y="24" fill="#1C1C1E" fontSize="9.2" fontWeight="700" fontFamily="ui-monospace, monospace">AUTO BILLING</text>
          <line x1="14" y1="33" x2="136" y2="33" stroke="#DCDCE2" />
          <text x="14" y="48" fill="#595960" fontSize="7.5" fontFamily="ui-monospace, monospace">Subtotal · Discount</text>
          <text x="14" y="61" fill="#FF5500" fontSize="7.5" fontWeight="700" fontFamily="ui-monospace, monospace">Generated SQL Bill</text>
        </g>
      </svg>
    </div>
  );
}

/* 07 — Motorcycle Parts & Services Shop Management System */
function MotorcycleVisual() {
  const modules = [
    { k: '01', label: 'Parts Catalogue', sub: 'Product listings' },
    { k: '02', label: 'Inventory Control', sub: 'Stock detail updates' },
    { k: '03', label: 'Customer Requests', sub: 'Inquiry handling' },
    { k: '04', label: 'Order Tracking', sub: 'Fulfilment workflow' },
    { k: '05', label: 'Service Scheduling', sub: 'Booking management' },
    { k: '06', label: 'Admin Operations', sub: 'Responsive console' },
  ];

  return (
    <div className="case-stage case-stage--auto">
      <div className="case-stage-bar">
        <span>AUTOMOTIVE OPERATIONS ARCHITECTURE</span>
        <span className="auto-badge">Verified CV modules</span>
      </div>

      <div className="auto-grid">
        <div className="auto-mech-panel">
          <svg
            viewBox="0 0 210 210"
            fill="none"
            role="img"
            aria-label="Mechanical brake rotor and sprocket technical diagram representing motorcycle parts and service engineering."
          >
            <g className="rotor-spin">
              <circle cx="105" cy="105" r="82" stroke="#52525B" strokeWidth="1.2" strokeDasharray="4 4" />
              <circle cx="105" cy="105" r="68" stroke="#E4E4E7" strokeWidth="10" strokeOpacity="0.16" />
              <circle cx="105" cy="105" r="68" stroke="#FF5500" strokeWidth="1.5" />
              <circle cx="105" cy="105" r="46" stroke="#A1A1AA" strokeWidth="1" />
              {Array.from({ length: 12 }).map((_, i) => {
                const a = (i * 30 * Math.PI) / 180;
                return (
                  <line
                    key={i}
                    x1={105 + Math.cos(a) * 50}
                    y1={105 + Math.sin(a) * 50}
                    x2={105 + Math.cos(a + 0.16) * 68}
                    y2={105 + Math.sin(a + 0.16) * 68}
                    stroke="#FF5500"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                );
              })}
              {Array.from({ length: 6 }).map((_, i) => {
                const a = (i * 60 * Math.PI) / 180;
                return (
                  <circle
                    key={`bolt-${i}`}
                    cx={105 + Math.cos(a) * 32}
                    cy={105 + Math.sin(a) * 32}
                    r="4.5"
                    fill="#18181B"
                    stroke="#E4E4E7"
                    strokeWidth="1.4"
                  />
                );
              })}
            </g>
            <circle cx="105" cy="105" r="18" fill="#111113" stroke="#FF5500" strokeWidth="1.5" />
            <text x="105" y="108" textAnchor="middle" fill="#FFFFFF" fontSize="6.5" fontFamily="ui-monospace, monospace" fontWeight="700">
              SYS-07
            </text>
          </svg>
          <div className="auto-mech-caption">
            <span>ROTOR SCHEMATIC</span>
            <span style={{ color: '#FF5500' }}>PARTS + SERVICE</span>
          </div>
        </div>

        <div className="auto-module-grid" role="list" aria-label="Platform functional modules">
          {modules.map((m) => (
            <div key={m.k} className="auto-module-tile" role="listitem">
              <span className="auto-mod-k">{m.k}</span>
              <strong>{m.label}</strong>
              <span>{m.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 08 — Rash Driving Detection & Steering Control */
function SafetyVisual() {
  return (
    <div className="case-stage case-stage--safety">
      <div className="case-stage-bar">
        <span>ECE // ROAD SAFETY &amp; CONTROL CONCEPT</span>
        <span className="safety-badge">Conceptual system diagram</span>
      </div>

      <svg
        viewBox="0 0 560 222"
        fill="none"
        role="img"
        aria-label="Conceptual road-safety system diagram showing vehicle lane boundaries, hazard warning zone, sensing and detection stage, alert indicator, and steering-control intervention block."
      >
        <g>
          <rect x="14" y="14" width="212" height="194" fill="#101317" stroke="rgba(255,255,255,0.14)" />
          <line x1="48" y1="14" x2="48" y2="208" stroke="#E5B97C" strokeWidth="2" strokeOpacity="0.65" />
          <line x1="192" y1="14" x2="192" y2="208" stroke="#E5B97C" strokeWidth="2" strokeOpacity="0.65" />
          <line x1="120" y1="14" x2="120" y2="208" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" strokeDasharray="10 10" />
          <path d="M78 70 Q120 38 162 70" stroke="#FF5500" strokeWidth="1.8" strokeDasharray="4 4" className="aquifer-flow" />
          <path d="M68 56 Q120 18 172 56" stroke="#FF5500" strokeWidth="1.2" strokeOpacity="0.55" />
          <g transform="translate(96, 84)">
            <rect width="48" height="86" rx="11" fill="#23262C" stroke="#FFFFFF" strokeWidth="1.5" />
            <rect x="6" y="18" width="36" height="20" rx="4" fill="#111317" stroke="#FF5500" strokeWidth="1" />
            <rect x="6" y="56" width="36" height="16" rx="3" fill="#111317" />
            <rect x="-4" y="16" width="4" height="16" rx="1" fill="#A1A1AA" />
            <rect x="48" y="16" width="4" height="16" rx="1" fill="#A1A1AA" />
            <rect x="-4" y="58" width="4" height="16" rx="1" fill="#A1A1AA" />
            <rect x="48" y="58" width="4" height="16" rx="1" fill="#A1A1AA" />
          </g>
          <circle cx="120" cy="46" r="7" fill="rgba(255,85,0,0.28)" stroke="#FF5500" strokeWidth="1.5" />
          <circle cx="120" cy="46" r="2.5" fill="#FF5500" />
          <text x="120" y="194" textAnchor="middle" fill="#FF9966" fontSize="6.6" fontFamily="ui-monospace, monospace" fontWeight="700">
            RISK MONITORING
          </text>
        </g>

        <g stroke="#E5B97C" strokeWidth="1.5" strokeOpacity="0.78">
          <path className="aquifer-flow" d="M226 111 H262" />
          <path className="aquifer-flow" d="M390 74 H418" />
          <path className="aquifer-flow" d="M390 148 H418" />
        </g>

        <g transform="translate(262, 46)">
          <rect width="128" height="130" fill="#141917" stroke="#E5B97C" strokeWidth="1.5" />
          <circle cx="14" cy="14" r="3.5" fill="#FF5500" />
          <text x="64" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="700" fontFamily="ui-monospace, monospace">DETECTION</text>
          <text x="64" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="8.8" fontWeight="700" fontFamily="ui-monospace, monospace">&amp; CONTROL</text>
          <text x="64" y="80" textAnchor="middle" fill="#E5B97C" fontSize="6.8" fontFamily="ui-monospace, monospace">SENSING STAGE</text>
          <text x="64" y="96" textAnchor="middle" fill="#9CA3AF" fontSize="6.6" fontFamily="ui-monospace, monospace">RISK EVALUATION</text>
        </g>

        <g transform="translate(418, 44)">
          <rect width="128" height="60" fill="#191311" stroke="#FF5500" strokeWidth="1.4" />
          <text x="64" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="ui-monospace, monospace">SAFETY ALERT</text>
          <text x="64" y="42" textAnchor="middle" fill="#FF9966" fontSize="6.6" fontFamily="ui-monospace, monospace">WARNING SIGNAL</text>
        </g>

        <g transform="translate(418, 118)">
          <rect width="128" height="60" fill="#141917" stroke="rgba(229,185,124,0.65)" />
          <text x="64" y="27" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="700" fontFamily="ui-monospace, monospace">STEERING</text>
          <text x="64" y="42" textAnchor="middle" fill="#E5B97C" fontSize="6.6" fontFamily="ui-monospace, monospace">INTERVENTION</text>
        </g>
      </svg>
    </div>
  );
}

export function FeaturedVisual({ project }: { project: ProjectItem }) {
  switch (project.stageTheme) {
    case 'hydro':
      return <AquiferVisual project={project} />;
    case 'vision':
      return <VisionVisual project={project} />;
    case 'green':
      return <GreenVentureVisual project={project} />;
    case 'rag':
      return <RagVisual />;
    case 'analytics':
      return <AnalyticsVisual />;
    case 'pos':
      return <RestaurantPosVisual />;
    case 'auto':
      return <MotorcycleVisual />;
    case 'safety':
      return <SafetyVisual />;
  }
}
