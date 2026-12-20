import type { ProjectItem } from '../data/projects';

const FEATURE_PATTERN: Array<'base' | 'mid' | 'hi' | 'warm'> = [
  'base', 'mid', 'hi', 'mid', 'base',
  'mid', 'hi', 'warm', 'hi', 'mid',
  'hi', 'warm', 'hi', 'mid', 'hi',
  'mid', 'hi', 'mid', 'hi', 'base',
  'base', 'mid', 'hi', 'base', 'mid',
];

function TinyImageNetVisual({ project }: { project: ProjectItem }) {
  const comparison = project.modelComparison;

  return (
    <div className="imagenet-visual">
      <div className="feature-mosaic-wrap">
        <div
          className="feature-mosaic"
          role="img"
          aria-label="Abstract 5 by 5 CNN feature-map grid motif representing 10-class image classification activations."
        >
          {FEATURE_PATTERN.map((tone, idx) => (
            <span
              key={idx}
              className={`feature-cell${tone !== 'base' ? ` feature-cell--${tone}` : ''}`}
              style={{ ['--cell-delay' as string]: `${(idx % 5) * 35 + Math.floor(idx / 5) * 20}ms` }}
              aria-hidden="true"
            />
          ))}
        </div>

        <div className="imagenet-param-box">
          <div className="param-title">Parameter Efficiency</div>
          <div className="param-figure">1.18M</div>
          <div className="param-compare">vs 16.8M comparison model</div>
          <div className="param-compare" style={{ marginTop: '0.35rem', color: '#7a879c' }}>
            4,500 / 500 stratified split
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
                    className={`metric-split ${
                      m.split === 'Official Test' ? 'metric-split--test' : 'metric-split--val'
                    }`}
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
                  className={`metric-fill${m.split === 'Official Test' ? ' metric-fill--warm' : ''}`}
                  style={{ width: `${m.accuracy}%` }}
                />
              </div>
            </div>
          ))}
        </figure>
      )}
    </div>
  );
}

function AquiferAiVisual() {
  return (
    <>
      <span className="sim-badge">Simulated data demo</span>
      <svg
        viewBox="0 0 460 220"
        fill="none"
        role="img"
        aria-label="Data-flow diagram from groundwater data through six n8n workflows and Cloudflare Worker API proxy to the React TypeScript dashboard and phone voice assistant."
      >
        {/* Subtle topographic contour lines */}
        <g stroke="#38BDF8" strokeOpacity="0.16" strokeWidth="1" fill="none">
          <path
            className="aquifer-contour"
            d="M-10 176 C 90 144, 155 205, 250 164 C 330 130, 395 178, 470 150"
          />
          <path
            className="aquifer-contour"
            d="M-10 194 C 100 168, 175 218, 268 182 C 348 152, 405 194, 470 172"
          />
          <path
            className="aquifer-contour"
            d="M-10 212 C 110 190, 185 224, 285 200 C 365 180, 415 210, 470 194"
          />
        </g>

        {/* Flow connectors */}
        <g stroke="#38BDF8" strokeOpacity="0.58" strokeWidth="1.5" fill="none">
          <path className="aquifer-flow" d="M104 102 L144 102" />
          <path className="aquifer-flow" d="M236 102 L276 102" />
          <path className="aquifer-flow" d="M318 82 L348 64" />
          <path className="aquifer-flow" d="M318 122 L348 140" />
        </g>

        {/* Stage 1: Groundwater Data */}
        <g transform="translate(14, 72)">
          <rect
            width="90"
            height="60"
            rx="12"
            fill="#0B1422"
            stroke="rgba(56, 189, 248, 0.35)"
          />
          <text x="45" y="27" textAnchor="middle" fill="#F5F7FA" fontSize="10" fontWeight="600" fontFamily="system-ui, sans-serif">
            Groundwater
          </text>
          <text x="45" y="42" textAnchor="middle" fill="#7DD3FC" fontSize="8.5" fontFamily="ui-monospace, monospace">
            Data Sources
          </text>
        </g>

        {/* Stage 2: 6 n8n Workflows */}
        <g transform="translate(144, 62)">
          <rect
            width="92"
            height="80"
            rx="12"
            fill="#0B1422"
            stroke="rgba(96, 165, 250, 0.42)"
          />
          <text x="46" y="26" textAnchor="middle" fill="#F5F7FA" fontSize="10" fontWeight="600" fontFamily="system-ui, sans-serif">
            6 n8n
          </text>
          <text x="46" y="40" textAnchor="middle" fill="#F5F7FA" fontSize="10" fontWeight="600" fontFamily="system-ui, sans-serif">
            Workflows
          </text>
          <text x="46" y="58" textAnchor="middle" fill="#8C9BB0" fontSize="7.5" fontFamily="ui-monospace, monospace">
            Ingest · Forecast
          </text>
          <text x="46" y="69" textAnchor="middle" fill="#8C9BB0" fontSize="7.5" fontFamily="ui-monospace, monospace">
            Risk · Reports
          </text>
        </g>

        {/* Stage 3: Cloudflare Worker Proxy */}
        <g transform="translate(276, 74)">
          <rect
            width="42"
            height="56"
            rx="10"
            fill="#141C2B"
            stroke="rgba(229, 185, 124, 0.5)"
          />
          <text x="21" y="24" textAnchor="middle" fill="#E5B97C" fontSize="7.5" fontWeight="600" fontFamily="ui-monospace, monospace">
            CF
          </text>
          <text x="21" y="36" textAnchor="middle" fill="#E5B97C" fontSize="6.8" fontFamily="ui-monospace, monospace">
            Worker
          </text>
          <text x="21" y="47" textAnchor="middle" fill="#8C9BB0" fontSize="6.4" fontFamily="ui-monospace, monospace">
            Proxy
          </text>
        </g>

        {/* Stage 4A: React + TS Dashboard */}
        <g transform="translate(348, 34)">
          <rect
            width="98"
            height="54"
            rx="11"
            fill="#0B1422"
            stroke="rgba(56, 189, 248, 0.42)"
          />
          <text x="49" y="23" textAnchor="middle" fill="#F5F7FA" fontSize="9.8" fontWeight="600" fontFamily="system-ui, sans-serif">
            Dashboard
          </text>
          <text x="49" y="38" textAnchor="middle" fill="#7DD3FC" fontSize="7.5" fontFamily="ui-monospace, monospace">
            React · 9 APIs
          </text>
        </g>

        {/* Stage 4B: Voice Assistant */}
        <g transform="translate(348, 114)">
          <rect
            width="98"
            height="54"
            rx="11"
            fill="#0B1422"
            stroke="rgba(229, 185, 124, 0.42)"
          />
          <text x="49" y="23" textAnchor="middle" fill="#F5F7FA" fontSize="9.8" fontWeight="600" fontFamily="system-ui, sans-serif">
            Voice Agent
          </text>
          <text x="49" y="38" textAnchor="middle" fill="#E5B97C" fontSize="7.5" fontFamily="ui-monospace, monospace">
            Phone Workflow
          </text>
        </g>
      </svg>
    </>
  );
}

function RagSupportVisual() {
  return (
    <svg
      viewBox="0 0 460 210"
      fill="none"
      role="img"
      aria-label="RAG architecture diagram linking internal policy documents, intent classification and retrieval, and policy-compliant answer generation."
    >
      {/* Connections */}
      <g stroke="#38BDF8" strokeOpacity="0.42" strokeWidth="1.5">
        <path className="rag-edge" d="M126 54 C 165 54, 165 104, 194 104" />
        <path className="rag-edge" d="M126 105 L194 105" />
        <path className="rag-edge" d="M126 156 C 165 156, 165 106, 194 106" />
        <path className="rag-edge" d="M294 105 L334 105" />
      </g>

      {/* Internal Document Nodes */}
      {[
        { y: 34, label: 'Policy Docs' },
        { y: 85, label: 'Runbooks' },
        { y: 136, label: 'FAQs' },
      ].map((doc) => (
        <g key={doc.label} transform={`translate(22, ${doc.y})`}>
          <rect
            className="rag-node rag-node--doc"
            width="104"
            height="40"
            rx="10"
            fill="rgba(56, 189, 248, 0.08)"
            stroke="rgba(56, 189, 248, 0.34)"
          />
          <rect x="12" y="13" width="12" height="14" rx="2" fill="none" stroke="#7DD3FC" strokeWidth="1.2" />
          <path d="M15 18h6M15 22h4" stroke="#7DD3FC" strokeWidth="1.1" />
          <text x="33" y="24" fill="#E6EDF7" fontSize="9.5" fontWeight="500" fontFamily="system-ui, sans-serif">
            {doc.label}
          </text>
        </g>
      ))}

      {/* Intent + Retrieval Node */}
      <g transform="translate(194, 62)">
        <rect
          className="rag-node rag-node--intent"
          width="100"
          height="86"
          rx="14"
          fill="rgba(96, 165, 250, 0.09)"
          stroke="rgba(96, 165, 250, 0.4)"
        />
        <text x="50" y="31" textAnchor="middle" fill="#F5F7FA" fontSize="10" fontWeight="600" fontFamily="system-ui, sans-serif">
          Intent &amp;
        </text>
        <text x="50" y="45" textAnchor="middle" fill="#F5F7FA" fontSize="10" fontWeight="600" fontFamily="system-ui, sans-serif">
          Retrieval
        </text>
        <text x="50" y="64" textAnchor="middle" fill="#7DD3FC" fontSize="7.6" fontFamily="ui-monospace, monospace">
          Query routing
        </text>
        <text x="50" y="75" textAnchor="middle" fill="#8C9BB0" fontSize="7.2" fontFamily="ui-monospace, monospace">
          Prompt tuning
        </text>
      </g>

      {/* Response Node */}
      <g transform="translate(334, 68)">
        <rect
          className="rag-node rag-node--response"
          width="108"
          height="74"
          rx="14"
          fill="rgba(229, 185, 124, 0.07)"
          stroke="rgba(229, 185, 124, 0.38)"
        />
        <circle cx="54" cy="24" r="6" fill="rgba(229, 185, 124, 0.25)" stroke="#E5B97C" strokeWidth="1.2" />
        <text x="54" y="46" textAnchor="middle" fill="#F5F7FA" fontSize="9.8" fontWeight="600" fontFamily="system-ui, sans-serif">
          Grounded Answer
        </text>
        <text x="54" y="60" textAnchor="middle" fill="#E5B97C" fontSize="7.4" fontFamily="ui-monospace, monospace">
          Policy-compliant
        </text>
      </g>
    </svg>
  );
}

function AnalyticsVisual() {
  const bars = [
    { x: 48, h: 54, cls: 'analytics-bar--1', fill: 'rgba(56, 189, 248, 0.42)' },
    { x: 88, h: 78, cls: 'analytics-bar--2', fill: 'rgba(56, 189, 248, 0.56)' },
    { x: 128, h: 66, cls: 'analytics-bar--3', fill: 'rgba(96, 165, 250, 0.58)' },
    { x: 168, h: 98, cls: 'analytics-bar--4', fill: 'rgba(56, 189, 248, 0.72)' },
    { x: 208, h: 112, cls: 'analytics-bar--5', fill: 'rgba(229, 185, 124, 0.72)' },
  ];

  return (
    <svg
      viewBox="0 0 460 210"
      fill="none"
      role="img"
      aria-label="Abstract analytics illustration showing SQL and ETL fed dashboard bars alongside a live WebSocket notification pipeline trend line."
    >
      {/* Card frame */}
      <rect x="20" y="18" width="234" height="174" rx="14" fill="#0B1320" stroke="rgba(255,255,255,0.09)" />
      <text x="38" y="42" fill="#8C9BB0" fontSize="8.5" fontFamily="ui-monospace, monospace">
        SQL · POWER BI (ILLUSTRATIVE)
      </text>

      {/* Grid lines */}
      <g stroke="#FFFFFF" strokeOpacity="0.06" strokeWidth="1">
        <path d="M38 164H238" />
        <path d="M38 128H238" />
        <path d="M38 92H238" />
        <path d="M38 56H238" />
      </g>

      {/* Bars */}
      {bars.map((b) => (
        <rect
          key={b.x}
          className={`analytics-bar ${b.cls}`}
          x={b.x}
          y={164 - b.h}
          width="24"
          height={b.h}
          rx="5"
          fill={b.fill}
        />
      ))}

      {/* Trend curve overlay */}
      <path
        className="analytics-line"
        d="M60 116 L100 94 L140 104 L180 76 L220 58"
        stroke="#E5B97C"
        strokeOpacity="0.78"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[
        [60, 116],
        [100, 94],
        [140, 104],
        [180, 76],
        [220, 58],
      ].map(([cx, cy], idx) => (
        <circle key={idx} cx={cx} cy={cy} r="3.2" fill="#0B1320" stroke="#E5B97C" strokeWidth="1.5" />
      ))}

      {/* Right pipeline blocks */}
      <g transform="translate(274, 28)">
        <rect width="166" height="44" rx="11" fill="#0B1320" stroke="rgba(56, 189, 248, 0.32)" />
        <text x="14" y="20" fill="#F5F7FA" fontSize="9.5" fontWeight="600" fontFamily="system-ui, sans-serif">
          WebSocket Live Stream
        </text>
        <text x="14" y="34" fill="#7DD3FC" fontSize="7.6" fontFamily="ui-monospace, monospace">
          Teams &amp; parent updates
        </text>
      </g>
      <g transform="translate(274, 84)">
        <rect width="166" height="44" rx="11" fill="#0B1320" stroke="rgba(96, 165, 250, 0.3)" />
        <text x="14" y="20" fill="#F5F7FA" fontSize="9.5" fontWeight="600" fontFamily="system-ui, sans-serif">
          ETL Pipeline
        </text>
        <text x="14" y="34" fill="#8C9BB0" fontSize="7.6" fontFamily="ui-monospace, monospace">
          POS + feedback records
        </text>
      </g>
      <g transform="translate(274, 140)">
        <rect width="166" height="44" rx="11" fill="#0B1320" stroke="rgba(229, 185, 124, 0.32)" />
        <text x="14" y="20" fill="#F5F7FA" fontSize="9.5" fontWeight="600" fontFamily="system-ui, sans-serif">
          Margin &amp; Returns SQL
        </text>
        <text x="14" y="34" fill="#E5B97C" fontSize="7.6" fontFamily="ui-monospace, monospace">
          Menu insight analysis
        </text>
      </g>
    </svg>
  );
}

export function ProjectVisual({ project }: { project: ProjectItem }) {
  switch (project.id) {
    case 'tiny-imagenet':
      return <TinyImageNetVisual project={project} />;
    case 'aquifer-ai':
      return <AquiferAiVisual />;
    case 'customer-support-agent':
      return <RagSupportVisual />;
    case 'analytics-dashboards':
      return <AnalyticsVisual />;
  }
}
