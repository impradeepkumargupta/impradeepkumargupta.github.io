const CREDLY_URL = 'https://www.credly.com/badges/7b92f87b-9654-437b-aee3-d9dad3865bf9';

export const RESUME_URL = './Pradeep_Kumar_Gupta_Resume.pdf';
export const RESUME_FILENAME = 'Pradeep_Kumar_Gupta_Resume.pdf';

export const NAV_ITEMS = [
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
] as const;

export const PROFILE = {
  name: 'Pradeep Kumar Gupta',
  headline: 'Google Cloud DevOps Engineer',
  badge: 'Google Cloud Certified Professional Cloud Architect',
  location: 'Delhi, India',
  email: 'impradeepkumargupta@gmail.com',
  github: 'https://github.com/impradeepkumargupta',
  githubLabel: 'github.com/impradeepkumargupta',
  linkedin: 'https://www.linkedin.com/in/impradeepkumargupta',
  linkedinLabel: 'linkedin.com/in/impradeepkumargupta',
  portfolio: 'https://impradeepkumargupta.github.io',
  portfolioLabel: 'impradeepkumargupta.github.io',
  summary:
    'Google Cloud DevOps & Platform Engineer with 4+ years of hands-on experience architecting, automating, and operating production-grade GKE platforms at scale. Trusted to own multi-environment infrastructure across 100+ microservices and 1,000+ nodes—leveraging core GCP services including GKE, Compute Engine, Cloud SQL, Cloud Storage, Cloud Run, VPC, IAM, Pub/Sub, and BigQuery alongside deep observability and sharp production troubleshooting to deliver reliable, cost-efficient cloud systems.',
};

export const CONTACT_LINKS = [
  { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, external: false },
  { label: 'LinkedIn', value: PROFILE.linkedinLabel, href: PROFILE.linkedin, external: true },
  { label: 'GitHub', value: PROFILE.githubLabel, href: PROFILE.github, external: true },
  { label: 'Portfolio', value: PROFILE.portfolioLabel, href: PROFILE.portfolio, external: true },
];

export const ACHIEVEMENTS = [
  {
    title: 'Cloud Migration & Cost Optimization',
    description:
      'Contributed to migrating 250+ virtual machines from Kyndryl (IBM) infrastructure to GCP with minimal downtime, and reduced cloud infrastructure costs by ~30% through rightsizing, autoscaling, and utilization monitoring.',
  },
  {
    title: 'Google Cloud Certified Professional Cloud Architect',
    description:
      'Earned Google Cloud’s flagship architecture credential (valid Dec 2025 – Dec 2027), validating expertise in scalable, secure, and resilient cloud systems.',
    linkUrl: CREDLY_URL,
    linkLabel: 'Verify on Credly',
  },
  {
    title: 'IELTS Academic — Overall 7.0 (C1)',
    description:
      'Certified proficient English (IDP Education, Sept 2025) supporting clear technical communication across international and remote engineering teams.',
  },
  {
    title: 'COMPEX Merit Scholarship — All Nepal Rank 66',
    description:
      'Awarded a fully funded undergraduate engineering scholarship at VIT by EdCIL and the Embassy of India (Ministry of External Affairs).',
  },
];

export const SKILL_GROUPS = [
  {
    title: 'Google Cloud Platform',
    items: [
      'GKE, Compute Engine & Cloud Run',
      'Cloud SQL, Cloud Storage & Firestore',
      'VPC, IAM & Cloud Networking',
      'Pub/Sub, BigQuery & Cloud Functions',
    ],
  },
  {
    title: 'DevOps & Infrastructure',
    items: [
      'Kubernetes & Microservices Orchestration',
      'Terraform (Modules & Remote State)',
      'Docker & Linux (RHEL / Ubuntu)',
      'Python, Bash & Troubleshooting',
    ],
  },
  {
    title: 'Observability & Reliability',
    items: [
      'Cloud Logging & Cloud Monitoring',
      'Grafana Dashboards & Alerting',
      'ELK Stack & Zabbix',
      'RCA & Cloud Cost Optimization',
    ],
  },
];

export const EXPERIENCE = {
  role: 'DevOps Engineer',
  company: 'Ericsson',
  companyUrl: 'https://www.ericsson.com',
  location: 'Gurugram, India',
  period: 'Feb 2023 – Present',
  highlights: [
    'Operate and scale production GKE platforms running 100+ microservices and 1,000+ nodes across dev, stage, and prod.',
    'Work hands-on with core GCP services—GKE, Compute Engine, Cloud SQL, Cloud Storage, Cloud Run, Cloud Functions, Pub/Sub, BigQuery, IAM, and VPC—for daily GCP DevOps operations.',
    'Provision and manage GCP infrastructure as code with Terraform across networking, compute, GKE, databases, and storage.',
    'Contributed to migrating 250+ VMs from Kyndryl (IBM) infrastructure to GCP with minimal downtime.',
    'Reduced cloud infrastructure spend by ~30% through rightsizing, autoscaling tuning, and utilization monitoring.',
    'Troubleshoot production issues across Kubernetes, Linux (RHEL), and networking using Grafana, ELK Stack, Zabbix, and Cloud Logging/Monitoring.',
  ],
  coreStack: [
    'GCP',
    'GKE',
    'Compute Engine',
    'Cloud SQL',
    'VPC & IAM',
    'Kubernetes',
    'Terraform',
    'Docker',
    'Linux (RHEL)',
    'Grafana',
    'ELK Stack',
    'Zabbix',
    'Python & Bash',
  ],
};

export const BTECH_EDUCATION = {
  degree: 'B.Tech, Computer Science & Engineering',
  institution: 'Vellore Institute of Technology (VIT), India',
  period: '2019 – 2023',
  note: 'COMPEX Full Scholarship (Embassy of India) · All Nepal Rank 66',
  subjects: [
    'Cloud Computing',
    'Distributed Systems',
    'Operating Systems',
    'Computer Networks',
    'Databases',
  ],
};

export const SCHOOL_EDUCATION = [
  {
    degree: 'Higher Secondary (+2, Science)',
    institution: 'Tilottama Higher Secondary School, Nepal',
    period: '2017 – 2019',
  },
  {
    degree: 'Secondary School (10th)',
    institution: 'Lord Gautam Buddha English Boarding High School, Nepal',
    period: '2017',
  },
];

export const CERTIFICATIONS: Array<{
  title: string;
  issuer: string;
  date: string;
  verifyUrl?: string;
  featured?: boolean;
}> = [
  {
    title: 'Google Cloud Certified — Professional Cloud Architect',
    issuer: 'Google Cloud',
    date: 'Dec 2025 – Dec 2027',
    verifyUrl: CREDLY_URL,
    featured: true,
  },
  {
    title: 'Build Infrastructure with Terraform on Google Cloud',
    issuer: 'Google Cloud Skill Badge',
    date: 'Aug 2024',
  },
  {
    title: 'Cloud Architecture: Design, Implement, and Manage',
    issuer: 'Google Cloud Skill Badge',
    date: 'Verified',
  },
  {
    title: 'Monitor and Log with Google Cloud Operations Suite',
    issuer: 'Google Cloud Skill Badge',
    date: 'Verified',
  },
  {
    title: 'LFS169: Introduction to GitOps',
    issuer: 'The Linux Foundation',
    date: 'May 2025',
  },
  {
    title: 'BCSS Automation Fundamental Level',
    issuer: 'Ericsson',
    date: 'Internal',
  },
  {
    title: 'IELTS Academic — Overall 7.0 (C1)',
    issuer: 'IDP Education',
    date: 'Sept 2025',
  },
];

export const TARGET_ROLES = [
  'GCP DevOps Engineer',
  'GCP Engineer',
  'Platform Engineer',
  'SRE',
  'Cloud Infrastructure Engineer',
];
