export type ProjectId =
  | 'aquifer-ai'
  | 'tiny-imagenet'
  | 'greenventure'
  | 'customer-support-agent'
  | 'analytics-dashboards'
  | 'restaurant-management'
  | 'motorcycle-shop'
  | 'rash-driving-detection';

export interface ModelMetric {
  label: string;
  split: 'Validation' | 'Official Test';
  accuracy: number;
  highlight?: boolean;
}

export interface ProjectItem {
  id: ProjectId;
  index: string;
  /** Flagship and top three receive full-width exhibition prominence. */
  prominence: 'flagship' | 'primary' | 'standard';
  orderLabel: string;
  category: string;
  title: string;
  headline: string;
  overview: string;
  problem: string;
  approach: string;
  outcome: string;
  pipeline?: string[];
  features: string[];
  stack: string[];
  /** Verified public repository URL only. Omit when source is private or unavailable. */
  repositoryUrl?: string;
  /** Clear status text shown when no public repository URL is available. */
  sourceStatus?: string;
  caveat?: string;
  modelComparison?: {
    caption: string;
    parameterNote: string;
    metrics: ModelMetric[];
  };
  reportedFigures?: {
    value: string;
    label: string;
    attribution: string;
  }[];
  stageTheme:
    | 'hydro'
    | 'vision'
    | 'green'
    | 'rag'
    | 'analytics'
    | 'pos'
    | 'auto'
    | 'safety';
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aquifer-ai',
    index: '01',
    prominence: 'flagship',
    orderLabel: 'Flagship · Environmental intelligence and AI systems.',
    category: 'AI / Environmental Intelligence / Agentic Systems',
    title: 'AQUIFER AI — Groundwater Analytics',
    headline: 'Intelligence beneath the surface.',
    overview:
      'An AI-powered groundwater monitoring and intelligence platform designed to analyse groundwater conditions, explore salinity and contamination risks, and forecast groundwater-level trends in Al Dhafra, Abu Dhabi, UAE.',
    problem:
      'Environmental teams and stakeholders need a clear, unified interface to review groundwater monitoring metrics, GeoJSON GIS maps, salinity/contamination indicators, forecasts, and plain-language answers without switching across fragmented sources.',
    approach:
      'Built a React and TypeScript frontend backed by six n8n workflows (including an incoming-call voice workflow) and nine REST API endpoints (/dashboard, /map, /forecast, /simulate, /contamination, /chat, /voice, /report, /alerts). A Cloudflare Worker proxy keeps API keys off the frontend and handles CORS and request timeouts, with automated deployment via GitHub Actions.',
    outcome:
      'Delivered an interactive hackathon platform uniting dashboard monitoring, GIS mapping, forecasting, simulation, contamination screening, conversational AI, voice interaction, reports, and alerts.',
    pipeline: [
      'GROUNDWATER DATA',
      'DATA PROCESSING',
      'RISK ANALYSIS',
      'FORECASTING',
      'AI ASSISTANT',
      'ENVIRONMENTAL INSIGHTS',
    ],
    features: [
      'Groundwater monitoring dashboard with wells, zones, rainfall, and alerts.',
      'Salinity and contamination risk screening with explainable indicators.',
      'Time-series forecasting lab and debounced what-if simulator.',
      'AI conversational assistant and incoming-call voice workflow via n8n.',
      'GeoJSON GIS groundwater map and automated briefing reports.',
      'Cloudflare Worker proxy and automated GitHub Actions deployment.',
    ],
    stack: ['React', 'TypeScript', 'n8n', 'Cloudflare Workers', 'REST APIs', 'GeoJSON', 'GitHub Actions'],
    repositoryUrl: 'https://github.com/Zoroluf/aquifer-ai-premium',
    caveat:
      'Data note: Simulated demonstration outputs are explicitly labelled SIMULATED inside the platform and are distinct from validated real groundwater measurements.',
    stageTheme: 'hydro',
  },
  {
    id: 'tiny-imagenet',
    index: '02',
    prominence: 'primary',
    orderLabel: 'Deep learning and computer vision.',
    category: 'Computer Vision / Deep Learning / Team Project (4 Members)',
    title: 'Tiny ImageNet Image Classification',
    headline: 'Compact CNNs with leak-free evaluation.',
    overview:
      'Built the data pipeline and collaborated in a team of four on a 10-class Tiny ImageNet classification task, comparing an MLP, baseline CNN, and compact four-block CNN using PyTorch.',
    problem:
      'Small-dataset image classification easily suffers from data leakage during preprocessing and bloated parameter counts that overfit without careful regularization.',
    approach:
      'Selected classes with a group-specific formula, created a stratified 4,500/500 train/validation split, and applied per-channel z-score normalization using training statistics only. Designed a compact 4-block CNN with batch normalization, global average pooling, and dropout, followed by data augmentation (random crop, flip, brightness and contrast jitter).',
    outcome:
      'The compact CNN used 14× fewer parameters (1.18M vs 16.8M), reached 78.6% official test accuracy, and improved to 86.4% validation accuracy with data augmentation.',
    features: [
      'Stratified 4,500/500 train/validation split with leak-free training-only z-score normalization.',
      'Controlled benchmark comparing MLP (44.2% val), baseline CNN (61.4% val), and compact 4-block CNN.',
      '14× parameter reduction: 1.18M parameters versus 16.8M for the comparison model.',
      'Data augmentation (random crop, flip, brightness and contrast jitter) raised validation accuracy to 86.4%.',
    ],
    stack: ['PyTorch', 'CNNs', 'Computer Vision', 'Python 3', 'Data Pipelines'],
    sourceStatus: 'Coursework repository not published publicly',
    modelComparison: {
      caption: 'Model Accuracy Comparison (Validation vs Official Test)',
      parameterNote: '1.18M params vs 16.8M comparison model (14× fewer)',
      metrics: [
        { label: 'MLP Baseline', split: 'Validation', accuracy: 44.2 },
        { label: 'Baseline CNN', split: 'Validation', accuracy: 61.4 },
        { label: 'Compact 4-Block CNN', split: 'Official Test', accuracy: 78.6, highlight: true },
        { label: 'Compact CNN + Augmentation', split: 'Validation', accuracy: 86.4, highlight: true },
      ],
    },
    stageTheme: 'vision',
  },
  {
    id: 'greenventure',
    index: '03',
    prominence: 'primary',
    orderLabel: 'Agentic AI and sustainability.',
    category: 'Generative AI / Agentic AI / Sustainability',
    title: 'GreenVenture — Voice AI Business & Sustainability Adviser',
    headline: 'Engineering intelligence for a sustainable future.',
    overview:
      'A voice-interactive, autonomous AI business and sustainability adviser built on n8n Cloud for AI Tech Fest 2026 — Challenge 3 ("Beyond Waste"). It listens to a founder’s business idea, asks targeted clarifying questions, runs deterministic financial and environmental models, and recommends green upgrades.',
    problem:
      'Entrepreneurs typically evaluate new business ideas on headline costs alone, without structured access to local utility tariffs, emission factors, or trade-off analysis for sustainable alternatives.',
    approach:
      'Orchestrated an n8n Cloud workflow linking webhooks, STT/TTS voice interaction, an AI Agent asking 2–3 targeted clarifying questions, Dubai/UAE utility tariff and emission-factor lookup, deterministic Low/Likely/High JavaScript financial and environmental models, and a live KPI scorecard dashboard updating every 4 seconds.',
    outcome:
      'Delivered an end-to-end hackathon adviser with structured JSON outputs, an exportable n8n workflow, design documentation, production prompts, and a full AI-use declaration in the repository.',
    pipeline: [
      'USER INPUT',
      'AI ORCHESTRATION',
      'FINANCIAL ANALYSIS',
      'ENVIRONMENTAL ANALYSIS',
      'ALTERNATIVES',
      'FINAL REPORT',
    ],
    features: [
      'Voice and chat intake with STT/TTS pipeline and 2–3 clarifying questions.',
      'Deterministic Low / Likely / High financial modelling in JavaScript.',
      'Environmental assessment grounded in Dubai/UAE utility tariffs and emission factors.',
      'Profitable green upgrade alternatives presented with honest trade-offs.',
      'Automated report output and live auto-refreshing KPI scorecard (4s interval).',
    ],
    stack: ['n8n Cloud', 'Generative AI', 'AI Agents', 'JavaScript', 'Webhooks', 'STT / TTS'],
    repositoryUrl: 'https://github.com/Zoroluf/The_last_4_agents_Ai_agentcontest_final',
    caveat:
      'Event context: AI Tech Fest 2026 · Challenge 3 ("Beyond Waste"). Live webhook endpoints are excluded here; see the repository README for workflow export and setup.',
    stageTheme: 'green',
  },
  {
    id: 'customer-support-agent',
    index: '04',
    prominence: 'standard',
    orderLabel: 'Applied LLMs and retrieval workflows.',
    category: 'Applied LLM / Retrieval-Augmented Generation',
    title: 'AI-Powered Customer Support & Solution Guidance Agent',
    headline: 'Grounded answers from internal policy documents.',
    overview:
      'Architected a Retrieval-Augmented Generation (RAG) customer support system that classifies incoming queries by intent and generates context-aware, policy-compliant answers grounded in internal documentation.',
    problem:
      'Manual support triage slows resolution and risks inconsistent replies when policy documents and runbooks are spread across internal knowledge bases.',
    approach:
      'Built automated retrieval workflows that classify user query intent, fetch relevant internal document passages dynamically, and synthesize grounded responses. Iteratively tested and tuned prompts and retrieval quality.',
    outcome:
      'Streamlined query resolution workflows and reduced manual intervention while keeping responses aligned with internal policy documents.',
    features: [
      'Intent classification before document retrieval and response generation.',
      'Context-aware, policy-compliant answers grounded in internal documents.',
      'Automated retrieval workflows replacing repetitive manual lookup.',
      'Iterative testing and tuning of prompts and retrieval quality.',
    ],
    stack: ['RAG', 'LLMs', 'Prompt Engineering', 'Automated Data Pipelines', 'Python 3'],
    sourceStatus: 'Source repository not published publicly',
    caveat:
      'Evaluation scores are omitted intentionally because no formal benchmark metrics are published in the available documentation.',
    stageTheme: 'rag',
  },
  {
    id: 'analytics-dashboards',
    index: '05',
    prominence: 'standard',
    orderLabel: 'Data engineering and BI analytics.',
    category: 'Data Engineering / BI Analytics / Pipelines',
    title: 'Student Feedback & Restaurant Analytics Dashboards',
    headline: 'Automated pipelines from raw records to decisions.',
    overview:
      'Delivered SQL-backed Power BI dashboards, automated ETL pipelines, and a live WebSocket notification workflow connecting student feedback (tracked by Student ID) and restaurant POS data to decision-makers.',
    problem:
      'Manual reporting across disconnected POS exports and academic feedback records delayed insight into student satisfaction, teaching quality, low-margin menu items, and return patterns.',
    approach:
      'Engineered Python and SQL ETL pipelines consolidating raw POS transactions and feedback into analytics-ready models, built Power BI monitoring dashboards, and implemented a live WebSocket pipeline for Microsoft Teams notifications and automated parent updates.',
    outcome:
      'Eliminated manual reporting and surfaced actionable margin and feedback insights; CV/project documentation reports a 35% increase in engagement/response rates and a 10% profit margin improvement after menu adjustments.',
    features: [
      'SQL-backed Power BI feedback dashboard tracking student feedback by Student ID.',
      'Live WebSocket pipeline for Microsoft Teams notifications and automated parent updates.',
      'Python and SQL ETL pipelines combining raw POS and customer feedback data.',
      'SQL sales and return analysis isolating low-margin and high-return menu items.',
    ],
    stack: ['Power BI', 'SQL', 'ETL Workflows', 'WebSocket', 'Python 3', 'Pandas'],
    sourceStatus: 'Internship deliverable — source not published publicly',
    reportedFigures: [
      { value: '+35%', label: 'Reported engagement & response rate increase', attribution: 'CV / project documentation' },
      { value: '+10%', label: 'Reported profit margin improvement post menu adjustment', attribution: 'CV / project documentation' },
    ],
    caveat:
      'Reported figures originate from the CV/project documentation and are not independently audited.',
    stageTheme: 'analytics',
  },
  {
    id: 'restaurant-management',
    index: '06',
    prominence: 'standard',
    orderLabel: 'Full-stack development and database systems.',
    category: 'Full-Stack Development / Software Engineering',
    title: 'Restaurant Management System',
    headline: 'From order to execution.',
    overview:
      'A restaurant ordering and billing application built with React.js, FastAPI, and SQL during the Glemator Technologies internship, covering user login, menu management, coupon codes, order processing, and automatic bill generation.',
    problem:
      'Dining operations require dependable order entry, consistent coupon discounts, up-to-date menus, and automatic billing backed by structured relational storage.',
    approach:
      'Connected a responsive React.js frontend to FastAPI REST endpoints and a relational SQL database handling authentication, menu management, coupon validation, order processing, and automated invoice generation.',
    outcome:
      'Delivered end-to-end ordering and automatic billing workflows integrated with team-developed frontend and backend modules.',
    features: [
      'User login and ordering interface.',
      'Menu management covering categories, items, and pricing updates.',
      'Coupon code support and order discount application.',
      'FastAPI backend order processing and REST integration.',
      'Automatic bill generation backed by relational SQL tables.',
    ],
    stack: ['React.js', 'FastAPI', 'SQL', 'REST APIs', 'Python 3'],
    sourceStatus: 'Remote repository currently empty — source not published',
    stageTheme: 'pos',
  },
  {
    id: 'motorcycle-shop',
    index: '07',
    prominence: 'standard',
    orderLabel: 'Full-stack development and business management.',
    category: 'Full-Stack Development / E-commerce / Management Systems',
    title: 'Motorcycle Parts and Services Shop Management System',
    headline: 'Powering the motorcycle service ecosystem.',
    overview:
      'An online motorcycle parts and services shop management platform delivered during the Dotch Endeavours internship to organize product listings, inventory updates, customer requests, orders, and motorcycle service scheduling.',
    problem:
      'Motorcycle parts retailers and service workshops often manage stock details, customer inquiries, parts orders, and booking schedules manually, slowing turnaround and creating inventory mismatches.',
    approach:
      'Built customer-facing parts catalogue and service booking flows alongside administrative features for order tracking, stock updates, and customer request handling, improving navigation and responsiveness across desktop, tablet, and mobile.',
    outcome:
      'Delivered a unified parts-and-service management web platform streamlining shop operations and cross-device customer access.',
    features: [
      'Motorcycle parts catalogue and product listings.',
      'Inventory management and stock detail updates.',
      'Customer management and service-request handling.',
      'Order management and status tracking.',
      'Motorcycle service scheduling and booking workflows.',
      'Administrative dashboard operations across desktop, tablet, and mobile.',
    ],
    stack: ['Web Development', 'Admin Dashboard', 'Responsive Design', 'Inventory & Order Workflows'],
    sourceStatus: 'Internship source code not published publicly',
    caveat:
      'Scope reflects verified CV documentation (Dotch Endeavours). Online payment integration is omitted because source code was not available for verification.',
    stageTheme: 'auto',
  },
  {
    id: 'rash-driving-detection',
    index: '08',
    prominence: 'standard',
    orderLabel: 'Undergraduate Electronics & Communication project.',
    category: 'Electronics & Communication / Intelligent Transportation / Safety Systems',
    title: 'Rash Driving Detection & Steering Control',
    headline: 'Detecting risk. Making roads safer.',
    overview:
      'An undergraduate Electronics and Communication Engineering project exploring rash-driving detection and steering-control intervention to improve road safety through a technology-driven monitoring and detection approach.',
    problem:
      'Unsafe or erratic driving behaviour elevates collision risk on roads; coupling early risk detection with assistive safety signalling or steering intervention explores ways to reduce driver reaction delay.',
    approach:
      'Structured as a closed-loop safety concept moving from sensing and monitoring through detection logic to hazard warning and steering-control intervention. Exact hardware component models and control code are not included in this repository.',
    outcome:
      'Completed as an undergraduate engineering capstone/project exploring technology-assisted road-safety intervention without publishing formal numeric test metrics online.',
    features: [
      'Problem domain: Identifying potentially unsafe or rash driving behaviour.',
      'Conceptual flow: Monitoring → Risk Detection → Warning / Steering-Control Intervention.',
      'Discipline: Electronics and Communication Engineering (MVJ College of Engineering).',
    ],
    stack: ['Electronics & Communication', 'Embedded Systems Concept', 'Road Safety'],
    sourceStatus: 'Undergraduate project documentation not published online',
    caveat:
      'Technical transparency note: Specific sensor models, microcontroller chips, algorithms, and test metrics are omitted because the original ECE schematics and documentation are not stored in this workspace.',
    stageTheme: 'safety',
  },
];
