export type ProjectId =
  | 'tiny-imagenet'
  | 'aquifer-ai'
  | 'customer-support-agent'
  | 'analytics-dashboards';

export interface ModelMetric {
  label: string;
  split: 'Validation' | 'Official Test';
  accuracy: number;
  note?: string;
  highlight?: boolean;
}

export interface ProjectItem {
  id: ProjectId;
  index: string;
  category: string;
  title: string;
  summary: string;
  outcome: string;
  highlights: string[];
  tags: string[];
  /**
   * Replace each `REPLACE_WITH_*` value below with the real GitHub repository URL.
   * When left as a placeholder, the UI renders a clear "Add repository URL" label
   * instead of a broken link.
   */
  repositoryUrl: string;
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
  featured?: boolean;
}

/**
 * Returns true if the URL is empty or still uses an editable placeholder token.
 */
export function isPlaceholderUrl(url: string): boolean {
  const trimmed = url.trim();
  return trimmed.length === 0 || trimmed.startsWith('REPLACE_WITH_');
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'tiny-imagenet',
    index: '01',
    category: 'Computer Vision · Team Project (4 Members)',
    title: 'Tiny ImageNet Image Classification',
    summary:
      'Built an end-to-end 10-class Tiny ImageNet classification pipeline with a stratified 4,500/500 train/validation split and per-channel z-score normalization computed strictly from training statistics.',
    outcome:
      'Compact four-block CNN (batch normalization, global average pooling, dropout) achieved 78.6% official test accuracy using 1.18M parameters versus 16.8M for the comparison model.',
    highlights: [
      'Prevented data leakage by computing per-channel z-score statistics on the training split only.',
      'Benchmarked an MLP (44.2% val), baseline CNN (61.4% val), and compact four-block CNN.',
      'Added data augmentation, lifting validation accuracy to 86.4%.',
    ],
    tags: ['PyTorch', 'CNNs', 'Computer Vision', 'Data Pipelines', 'Python'],
    repositoryUrl: 'REPLACE_WITH_TINY_IMAGENET_REPOSITORY_URL',
    modelComparison: {
      caption: 'Model Accuracy Comparison (Validation vs Official Test)',
      parameterNote: 'Compact CNN: 1.18M params vs 16.8M comparison model',
      metrics: [
        {
          label: 'MLP Baseline',
          split: 'Validation',
          accuracy: 44.2,
        },
        {
          label: 'Baseline CNN',
          split: 'Validation',
          accuracy: 61.4,
        },
        {
          label: 'Compact 4-Block CNN',
          split: 'Official Test',
          accuracy: 78.6,
          note: '1.18M params',
          highlight: true,
        },
        {
          label: 'Compact CNN + Augmentation',
          split: 'Validation',
          accuracy: 86.4,
          note: 'Augmented val',
          highlight: true,
        },
      ],
    },
    featured: true,
  },
  {
    id: 'aquifer-ai',
    index: '02',
    category: 'Hackathon · AI Agent, Voice & Cloud',
    title: 'AQUIFER AI — Groundwater Analytics',
    summary:
      'An AI agent and voice assistant platform built for groundwater analytics during a hackathon, uniting phone-based Q&A, workflow automation, and an interactive monitoring dashboard.',
    outcome:
      'Connected six n8n workflows and nine REST APIs into a React and TypeScript dashboard backed by a Cloudflare Worker proxy and automated GitHub Actions deployment.',
    highlights: [
      'Built a voice agent that answers groundwater questions through a phone workflow.',
      'Configured six n8n workflows for data ingestion, forecasts, contamination risk flags, and reports.',
      'Developed a React + TypeScript dashboard consuming nine REST APIs for forecasts, GIS maps, alerts, and simulations.',
      'Deployed a Cloudflare Worker to keep API keys off the frontend and handle CORS and request timeouts.',
    ],
    tags: ['React', 'TypeScript', 'n8n', 'Cloudflare Workers', 'REST APIs', 'GitHub Actions'],
    repositoryUrl: 'REPLACE_WITH_AQUIFER_AI_REPOSITORY_URL',
    caveat:
      'Simulated data note: Forecast scenarios, risk flags, and simulation outputs shown in the platform are simulated for hackathon demonstration and are not real groundwater measurements.',
  },
  {
    id: 'customer-support-agent',
    index: '03',
    category: 'Applied LLM · Retrieval-Augmented Generation',
    title: 'AI-Powered Customer Support & Solution Guidance Agent',
    summary:
      'Designed a retrieval-augmented generation (RAG) support system that classifies incoming query intent and generates context-aware, policy-compliant answers grounded in internal documents.',
    outcome:
      'Structured automated retrieval workflows with iterative prompt and retrieval tuning to keep responses aligned with internal policy documents.',
    highlights: [
      'Classifies user query intent before routing to document retrieval and answer synthesis.',
      'Generates context-aware responses anchored in internal policy documentation.',
      'Built automated retrieval workflows and iteratively refined prompts and retrieval quality.',
    ],
    tags: ['RAG', 'LLMs', 'Prompt Engineering', 'Automated Pipelines', 'Python'],
    repositoryUrl: 'REPLACE_WITH_CUSTOMER_SUPPORT_REPOSITORY_URL',
    caveat:
      'Evaluation metrics are intentionally omitted here until formal benchmark measurements are published.',
  },
  {
    id: 'analytics-dashboards',
    index: '04',
    category: 'Data Engineering & BI Analytics',
    title: 'Student Feedback & Restaurant Analytics Dashboards',
    summary:
      'Delivered SQL-backed Power BI dashboards, automated ETL pipelines, and a live WebSocket notification workflow connecting education feedback and restaurant POS operations to actionable decisions.',
    outcome:
      'Combined POS and feedback datasets to highlight low-margin, high-return items and streamline stakeholder alerts through Microsoft Teams and parent updates.',
    highlights: [
      'Built a Power BI student feedback dashboard backed by structured SQL queries.',
      'Developed a live WebSocket pipeline for Microsoft Teams notifications and automated parent updates.',
      'Engineered ETL pipelines uniting POS transactions and customer feedback records.',
      'Analyzed sales and returns in SQL to identify low-margin and high-return menu items.',
    ],
    tags: ['Power BI', 'SQL', 'ETL', 'WebSocket', 'Python', 'Data Analytics'],
    repositoryUrl: 'REPLACE_WITH_ANALYTICS_DASHBOARDS_REPOSITORY_URL',
    reportedFigures: [
      {
        value: '+35%',
        label: 'Reported engagement & response rate increase',
        attribution: 'Project / resume figure',
      },
      {
        value: '+10%',
        label: 'Reported profit margin improvement post menu adjustment',
        attribution: 'Project / resume figure',
      },
    ],
    caveat:
      'Figures above are reported from the project/resume summary and have not been independently audited.',
  },
];
