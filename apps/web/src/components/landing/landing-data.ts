import type { OpportunityType } from '@afrciq/contracts';

export type CareerTrackFilter =
  | 'All'
  | 'Product'
  | 'Engineering'
  | 'Data'
  | 'Operations';

export interface CareerMatchItem {
  readonly title: string;
  readonly matchPercent: number;
  readonly tag: string;
}

export interface PersonaOption {
  readonly id: 'student' | 'switcher' | 'builder';
  readonly label: string;
  readonly matches: readonly CareerMatchItem[];
}

export const PERSONA_OPTIONS: readonly PersonaOption[] = [
  {
    id: 'student',
    label: 'Student',
    matches: [
      { title: 'Product Strategy', matchPercent: 94, tag: 'Top Fit' },
      { title: 'Business Analytics', matchPercent: 88, tag: 'Strong Fit' },
      { title: 'Growth Operations', matchPercent: 81, tag: 'Viable' },
    ],
  },
  {
    id: 'switcher',
    label: 'Career Switcher',
    matches: [
      { title: 'Fintech Product', matchPercent: 96, tag: 'Top Fit' },
      { title: 'Customer Success', matchPercent: 89, tag: 'Strong Fit' },
      { title: 'Risk Operations', matchPercent: 84, tag: 'Viable' },
    ],
  },
  {
    id: 'builder',
    label: 'Early-Career',
    matches: [
      { title: 'Full-Stack Engineering', matchPercent: 95, tag: 'Top Fit' },
      { title: 'Solutions Engineering', matchPercent: 87, tag: 'Strong Fit' },
      { title: 'QA Automation', matchPercent: 80, tag: 'Viable' },
    ],
  },
];

export interface CuratedRoleItem {
  readonly id: string;
  readonly role: string;
  readonly company: string;
  readonly city: string;
  readonly track: Exclude<CareerTrackFilter, 'All'>;
  readonly type: OpportunityType;
}

export const CURATED_ROLES: readonly CuratedRoleItem[] = [
  {
    id: 'role-1',
    role: 'Associate Product Analyst',
    company: 'Paystack',
    city: 'Lagos',
    track: 'Product',
    type: 'ENTRY_LEVEL',
  },
  {
    id: 'role-2',
    role: 'Junior Backend Engineer',
    company: 'Moniepoint',
    city: 'Remote',
    track: 'Engineering',
    type: 'JOB',
  },
  {
    id: 'role-3',
    role: 'Data Analytics Intern',
    company: 'M-KOPA',
    city: 'Nairobi',
    track: 'Data',
    type: 'INTERNSHIP',
  },
  {
    id: 'role-4',
    role: 'Expansion Operations Associate',
    company: 'Wave',
    city: 'Dakar',
    track: 'Operations',
    type: 'ENTRY_LEVEL',
  },
  {
    id: 'role-5',
    role: 'Frontend Engineering Intern',
    company: 'Flutterwave',
    city: 'Lagos',
    track: 'Engineering',
    type: 'INTERNSHIP',
  },
];
