export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  bullets: string[];
  accent?: 'cyan' | 'warm';
}

export interface SkillGroup {
  id: 'languages' | 'ai-data' | 'web-cloud';
  title: string;
  subtitle: string;
  items: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  location: string;
  period: string;
  status?: string;
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  kind: 'Certification' | 'Leadership';
}

export interface ActivityItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  description: string;
}

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export const ABOUT_FACTS = [
  {
    label: 'Current Study',
    value: 'MSc AI & Machine Learning',
    detail: 'University of Birmingham, Dubai',
  },
  {
    label: 'Undergraduate',
    value: 'B.E. Electronics & Comm.',
    detail: 'MVJ College of Engineering, Bengaluru',
  },
  {
    label: 'Core Focus',
    value: 'AI, Data & Cloud Systems',
    detail: 'Models, pipelines & AWS infrastructure',
  },
  {
    label: 'Cloud Credential',
    value: 'AWS Cloud Practitioner',
    detail: 'Certified foundation in AWS services',
  },
] as const;

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'accenture',
    company: 'Accenture (DBSM)',
    role: 'Cloud Engineer Intern',
    period: 'May 2026 – Sep 2026',
    bullets: [
      'Deployed and configured AWS EC2 instances using Amazon Linux, Apache, and MySQL.',
      'Designed a VPC with public and private subnets, route tables, an Internet Gateway, and a NAT Gateway.',
      'Worked with AWS S3, IAM, RDS, and CloudWatch.',
    ],
    accent: 'cyan',
  },
  {
    id: 'glemator',
    company: 'Glemator Technologies',
    role: 'Python Full Stack Developer Intern',
    period: 'Nov 2025 – Feb 2026',
    bullets: [
      'Developed an AI-powered mock interview platform with voice practice, generated questions, and automated feedback.',
      'Built a restaurant ordering and billing application using React, FastAPI, and SQL.',
      'Contributed to a learning management system with courses, lectures, assignments, quizzes, and progress tracking.',
    ],
    accent: 'warm',
  },
  {
    id: 'bigdata-bizviz',
    company: 'Bigdata Bizviz Technologies',
    role: 'Data Engineer / Data Analyst Intern',
    period: 'Feb 2025 – May 2025',
    bullets: [
      'Cleaned and structured datasets in collaboration with project stakeholders.',
      'Built Python and SQL data pipelines for POS and customer feedback data.',
      'Delivered Power BI dashboards and analyzed student feedback, sales, and returns.',
    ],
    accent: 'cyan',
  },
  {
    id: 'dotch',
    company: 'Dotch Endeavours',
    role: 'Full Stack Developer Intern',
    period: 'Oct 2023 – Nov 2023',
    bullets: [
      'Worked on a motorcycle parts and service booking platform.',
      'Built admin features for managing orders, inventory, and customer requests.',
      'Improved responsive layout design and site navigation.',
    ],
    accent: 'warm',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming, querying & web foundations',
    items: ['Python', 'SQL', 'Java', 'C', 'TypeScript', 'HTML/CSS'],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    subtitle: 'Modeling, retrieval workflows & analytics',
    items: [
      'PyTorch',
      'scikit-learn',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Power BI',
      'Deep learning',
      'CNNs',
      'Computer vision',
      'RAG',
      'LLMs',
      'Prompt engineering',
      'ETL',
      'Automated data pipelines',
    ],
  },
  {
    id: 'web-cloud',
    title: 'Web & Cloud',
    subtitle: 'Full-stack delivery, automation & AWS infrastructure',
    items: [
      'React',
      'FastAPI',
      'REST APIs',
      'WebSocket',
      'n8n',
      'Cloudflare Workers',
      'AWS (EC2, S3, IAM, VPC, RDS, CloudWatch)',
      'Linux',
      'Apache',
      'MySQL',
      'Git',
      'GitHub Actions',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'uob-dubai',
    institution: 'University of Birmingham',
    degree: 'MSc Artificial Intelligence and Machine Learning',
    location: 'Dubai, UAE',
    period: 'Sep 2026 – Present',
    status: 'Current',
  },
  {
    id: 'mvj',
    institution: 'MVJ College of Engineering',
    degree: 'Bachelor of Engineering in Electronics and Communication',
    location: 'Bengaluru, India',
    period: 'Dec 2021 – Oct 2025',
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    kind: 'Certification',
  },
  {
    id: 'deloitte-da',
    title: 'Deloitte Data Analytics Job Simulation Certification',
    issuer: 'Deloitte',
    kind: 'Certification',
  },
  {
    id: 'ncc-leader',
    title: 'National Cadet Corps Leader',
    issuer: 'National Cadet Corps',
    kind: 'Leadership',
  },
];

export const ACTIVITIES: ActivityItem[] = [
  {
    id: 'ubfalcons',
    organization: 'UBFalcons Racing Team, University of Birmingham Dubai',
    role: 'AI & Autonomy Team · Simulation & Validation',
    period: 'Autonomous Platform Cup 2027',
    description:
      'Contributing to simulation and validation within the AI & Autonomy team preparing for the Autonomous Platform Cup 2027.',
  },
  {
    id: 'rta-hackathon',
    organization: 'RTA AI Hackathon, Dubai',
    role: 'Participant · Transit Route Optimization',
    period: '2026',
    description:
      'Developed a bus route optimization model to identify sharp passenger-load drops and support earlier return trips; recognized by the RTA IT team and judges for feasibility and cost efficiency.',
  },
];
