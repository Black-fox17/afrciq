import type { CareerPathSlug } from '@afrciq/contracts';

export interface CareerPathDefinition {
  readonly slug: CareerPathSlug;
  readonly title: string;
  readonly rationale: string;
  readonly focusSkills: readonly string[];
  readonly starterRoles: readonly string[];
}

export const CAREER_PATH_CATALOG: readonly CareerPathDefinition[] = [
  {
    slug: 'product-strategy',
    title: 'Product Strategy & Operations',
    rationale:
      'You combine structured problem-solving with user empathy—ideal for defining what gets built and why.',
    focusSkills: ['User Discovery', 'Product Specs', 'Prioritization', 'SQL Basics'],
    starterRoles: ['Associate Product Analyst', 'Junior Product Manager', 'Product Operations Associate'],
  },
  {
    slug: 'software-engineering',
    title: 'Full-Stack Software Engineering',
    rationale:
      'You enjoy building systems from first principles and turning complex logic into reliable digital products.',
    focusSkills: ['TypeScript', 'API Design', 'PostgreSQL', 'Automated Testing'],
    starterRoles: ['Junior Backend Engineer', 'Frontend Engineering Intern', 'Associate Software Engineer'],
  },
  {
    slug: 'data-analytics',
    title: 'Data & Business Analytics',
    rationale:
      'You naturally look for patterns in numbers and turn messy datasets into clear commercial decisions.',
    focusSkills: ['SQL', 'Data Visualization', 'Spreadsheets', 'Metric Design'],
    starterRoles: ['Data Analytics Intern', 'Junior BI Analyst', 'Commercial Data Analyst'],
  },
  {
    slug: 'growth-operations',
    title: 'Growth & Expansion Operations',
    rationale:
      'You thrive on momentum, execution speed, and coordinating people and processes to scale real-world impact.',
    focusSkills: ['Funnel Analysis', 'Partner Outreach', 'Process Design', 'Experimentation'],
    starterRoles: ['Operations Associate', 'Growth Analyst', 'Market Expansion Intern'],
  },
  {
    slug: 'fintech-finance',
    title: 'Fintech & Digital Finance',
    rationale:
      'Your comfort with financial mechanics, risk, and compliance maps directly to Africa’s fastest-growing sector.',
    focusSkills: ['Payment Flows', 'Risk & KYC', 'Financial Modeling', 'Regulatory Ops'],
    starterRoles: ['Fintech Operations Analyst', 'Risk & Compliance Associate', 'Treasury Analyst'],
  },
  {
    slug: 'product-design',
    title: 'UX & Product Design',
    rationale:
      'You have strong visual instincts and care deeply about making tools feel effortless and human.',
    focusSkills: ['Figma', 'Design Systems', 'Prototyping', 'Usability Testing'],
    starterRoles: ['Junior Product Designer', 'UI/UX Design Intern', 'Design Systems Associate'],
  },
];
