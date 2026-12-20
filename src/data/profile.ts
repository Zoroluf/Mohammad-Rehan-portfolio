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
      'Deployed and configured AWS EC2 instances on Amazon Linux with Apache and MySQL, setting security groups and HTTP access to host a publicly accessible website.',
      'Designed a custom VPC with public and private subnets, route tables, an Internet Gateway, and a NAT Gateway to control network routing and isolation.',
      'Implemented core AWS services (S3, IAM, RDS, CloudWatch) for storage, identity and access management, managed databases, and monitoring.',
    ],
    accent: 'cyan',
  },
  {
    id: 'glemator',
    company: 'Glemator Technologies',
    role: 'Python Full Stack Developer Intern',
    period: 'Nov 2025 – Feb 2026',
    bullets: [
      'Developed an AI-powered mock interview platform with voice-based practice, AI-generated questions, and automated performance feedback.',
      'Built a restaurant ordering and billing application using React.js, FastAPI, and SQL, featuring login, menu management, coupon codes, order processing, and automatic bill generation.',
      'Contributed to a Learning Management System (LMS) with course management, video lectures, assignments, quizzes, and student progress tracking.',
      'Collaborated with developers to integrate frontend and backend features across the mock interview, restaurant, and LMS applications.',
    ],
    accent: 'warm',
  },
  {
    id: 'bigdata-bizviz',
    company: 'Bigdata Bizviz Technologies',
    role: 'Data Engineer / Data Analyst Intern',
    period: 'Feb 2025 – May 2025',
    bullets: [
      'Worked with the project team and Texas A&M University–Commerce (TAMUC) stakeholders to clean and structure datasets for downstream analysis.',
      'Built data pipelines using Python and SQL to consolidate raw point-of-sale (POS) and customer feedback data into analytics-ready models, removing manual reporting.',
      'Delivered Power BI dashboards for academic and sales monitoring to support faster, data-driven decisions.',
      'Analyzed student feedback, sales, and return data to uncover trends, low-margin items, and actionable insights.',
    ],
    accent: 'cyan',
  },
  {
    id: 'dotch',
    company: 'Dotch Endeavours',
    role: 'Full Stack Developer Intern',
    period: 'Oct 2023 – Nov 2023',
    bullets: [
      'Delivered an online platform for selling motorcycle parts and booking services, covering product listings, inventory updates, order management, and service scheduling.',
      'Built admin features to track orders, maintain stock details, and handle customer requests.',
      'Improved site design, navigation, and responsiveness across desktop, tablet, and mobile devices.',
      'Collaborated with the team to refine platform features, admin tools, and design improvements.',
    ],
    accent: 'warm',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    title: 'Languages',
    subtitle: 'Core programming, querying & web foundations',
    items: ['Python 3', 'SQL', 'Java', 'C', 'TypeScript', 'HTML/CSS'],
  },
  {
    id: 'ai-data',
    title: 'AI & Data',
    subtitle: 'Modeling, retrieval workflows & analytics',
    items: [
      'PyTorch',
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Power BI',
      'Deep Learning',
      'CNNs',
      'Computer Vision',
      'RAG',
      'LLMs',
      'Prompt Engineering',
      'ETL Workflows',
      'Automated Data Pipelines',
    ],
  },
  {
    id: 'web-cloud',
    title: 'Web & Cloud',
    subtitle: 'Full-stack delivery, automation & AWS infrastructure',
    items: [
      'React.js',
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
      'GitHub Actions (CI/CD)',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'uob-dubai',
    institution: 'University of Birmingham',
    degree: 'MSc in Artificial Intelligence and Machine Learning',
    location: 'Dubai, UAE',
    period: 'Sept 2026 – Present',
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

export const TECHNICAL_EXPERTISE = [
  'Python',
  'Java',
  'C',
  'SQL',
  'Machine Learning',
  'NumPy',
  'Pandas',
  'React',
  'FastAPI',
  'AWS',
  'Azure',
  'Git',
  'Generative AI',
  'RAG',
  'n8n',
] as const;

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
    id: 'ncc-c',
    title: 'NCC C Certificate · National Cadet Corps Leader',
    issuer: 'MVJ College of Engineering',
    kind: 'Leadership',
  },
  {
    id: 'basketball',
    title: 'National-Level Basketball Participation',
    issuer: 'Competitive Sports Achievement',
    kind: 'Leadership',
  },
  {
    id: 'mvj-cgpa',
    title: 'Undergraduate CGPA: 7.33 / 10',
    issuer: 'B.E. Electronics & Communication · MVJCE',
    kind: 'Certification',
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
    organization: 'RTA AI Hackathon, Dubai, UAE',
    role: 'Participant · Transit Route Optimization',
    period: '2026',
    description:
      'Developed a bus route optimization model that detects stops where passenger load falls sharply on long routes, enabling early U-turns to the start point for higher frequency, less crowding, and lower fuel use. Recognized by the RTA IT team and judges for its feasibility and cost efficiency.',
  },
];
