import type { AssessmentQuestion, CareerPathSlug, ClarityDimension } from '@afrciq/contracts';

export type CareerWeightMap = Partial<Record<CareerPathSlug, number>>;

export interface WeightedAssessmentOption {
  readonly id: string;
  readonly label: string;
  readonly hint: string;
  readonly weights: CareerWeightMap;
}

export interface WeightedAssessmentQuestion {
  readonly id: string;
  readonly dimension: ClarityDimension;
  readonly prompt: string;
  readonly options: readonly WeightedAssessmentOption[];
}

export const CLARITY_QUESTIONS: readonly WeightedAssessmentQuestion[] = [
  {
    id: 'q1-energy',
    dimension: 'interests',
    prompt: 'When you join a new project, what pulls your attention first?',
    options: [
      {
        id: 'q1-a',
        label: 'How the system is built under the hood',
        hint: 'Architecture, code, and reliability',
        weights: { 'software-engineering': 5, 'data-analytics': 2 },
      },
      {
        id: 'q1-b',
        label: 'Why users need it and what problem it solves',
        hint: 'Strategy, clarity, and priorities',
        weights: { 'product-strategy': 5, 'product-design': 3 },
      },
      {
        id: 'q1-c',
        label: 'How it looks, feels, and flows on screen',
        hint: 'Craft, layout, and user experience',
        weights: { 'product-design': 5, 'product-strategy': 2 },
      },
      {
        id: 'q1-d',
        label: 'How it makes money and reaches more people',
        hint: 'Growth, distribution, and unit economics',
        weights: { 'growth-operations': 5, 'fintech-finance': 3 },
      },
    ],
  },
  {
    id: 'q2-strength',
    dimension: 'skills',
    prompt: 'Which strength do people already come to you for?',
    options: [
      {
        id: 'q2-a',
        label: 'Breaking down numbers, tables, or reports',
        hint: 'Spotting trends others miss',
        weights: { 'data-analytics': 5, 'fintech-finance': 4 },
      },
      {
        id: 'q2-b',
        label: 'Writing clean code or fixing technical bugs',
        hint: 'Building working tools fast',
        weights: { 'software-engineering': 5, 'data-analytics': 2 },
      },
      {
        id: 'q2-c',
        label: 'Organizing chaos into a clear step-by-step plan',
        hint: 'Coordinating teams and deadlines',
        weights: { 'growth-operations': 5, 'product-strategy': 4 },
      },
      {
        id: 'q2-d',
        label: 'Designing visuals, decks, or clean interfaces',
        hint: 'Making complex ideas intuitive',
        weights: { 'product-design': 5, 'product-strategy': 2 },
      },
    ],
  },
  {
    id: 'q3-background',
    dimension: 'background',
    prompt: 'Which best describes your current background?',
    options: [
      {
        id: 'q3-a',
        label: 'Computer science, engineering, or self-taught tech',
        hint: 'Comfortable with technical tools',
        weights: { 'software-engineering': 4, 'data-analytics': 3 },
      },
      {
        id: 'q3-b',
        label: 'Finance, economics, accounting, or banking',
        hint: 'Grounded in markets and numbers',
        weights: { 'fintech-finance': 5, 'data-analytics': 4, 'product-strategy': 2 },
      },
      {
        id: 'q3-c',
        label: 'Business, marketing, communications, or ops',
        hint: 'People, execution, and commercial thinking',
        weights: { 'growth-operations': 4, 'product-strategy': 4 },
      },
      {
        id: 'q3-d',
        label: 'Design, arts, psychology, or humanities',
        hint: 'Human behavior, storytelling, and craft',
        weights: { 'product-design': 5, 'product-strategy': 3 },
      },
    ],
  },
  {
    id: 'q4-problem',
    dimension: 'skills',
    prompt: 'You have 48 hours to improve a struggling product. What do you do?',
    options: [
      {
        id: 'q4-a',
        label: 'Query the data to find where users drop off',
        hint: 'Diagnose with metrics first',
        weights: { 'data-analytics': 5, 'product-strategy': 3 },
      },
      {
        id: 'q4-b',
        label: 'Interview 5 users and redesign the main flow',
        hint: 'Fix the friction directly',
        weights: { 'product-design': 5, 'product-strategy': 3 },
      },
      {
        id: 'q4-c',
        label: 'Refactor the slow bottlenecks and ship a patch',
        hint: 'Solve it through engineering',
        weights: { 'software-engineering': 5 },
      },
      {
        id: 'q4-d',
        label: 'Audit pricing, onboarding, and partner channels',
        hint: 'Unlock revenue and adoption',
        weights: { 'fintech-finance': 4, 'growth-operations': 5 },
      },
    ],
  },
  {
    id: 'q5-environment',
    dimension: 'interests',
    prompt: 'What kind of daily work energizes you most?',
    options: [
      {
        id: 'q5-a',
        label: 'Deep, uninterrupted focus solving hard logic problems',
        hint: 'Maker schedule and technical depth',
        weights: { 'software-engineering': 5, 'data-analytics': 4 },
      },
      {
        id: 'q5-b',
        label: 'Bridging engineers, designers, and business leads',
        hint: 'Cross-functional alignment',
        weights: { 'product-strategy': 5, 'growth-operations': 3 },
      },
      {
        id: 'q5-c',
        label: 'High-trust financial, risk, or compliance precision',
        hint: 'Structured, high-stakes decisions',
        weights: { 'fintech-finance': 5, 'data-analytics': 2 },
      },
      {
        id: 'q5-d',
        label: 'Sketching, prototyping, and refining user journeys',
        hint: 'Creative problem-solving',
        weights: { 'product-design': 5 },
      },
    ],
  },
  {
    id: 'q6-goal',
    dimension: 'goals',
    prompt: 'Where do you want your career to take you in 3 years?',
    options: [
      {
        id: 'q6-a',
        label: 'Lead product vision at a high-growth tech company',
        hint: 'Product leadership track',
        weights: { 'product-strategy': 5, 'fintech-finance': 2 },
      },
      {
        id: 'q6-b',
        label: 'Become a senior engineer or technical architect',
        hint: 'Deep engineering mastery',
        weights: { 'software-engineering': 5 },
      },
      {
        id: 'q6-c',
        label: 'Own growth, markets, or country operations',
        hint: 'General management and scaling',
        weights: { 'growth-operations': 5, 'fintech-finance': 3 },
      },
      {
        id: 'q6-d',
        label: 'Drive strategy through data science or design leadership',
        hint: 'Specialist craft with strategic voice',
        weights: { 'data-analytics': 4, 'product-design': 4 },
      },
    ],
  },
];

export function getPublicAssessmentQuestions(): readonly AssessmentQuestion[] {
  return CLARITY_QUESTIONS.map((question) => ({
    id: question.id,
    dimension: question.dimension,
    prompt: question.prompt,
    options: question.options.map((option) => ({
      id: option.id,
      label: option.label,
      hint: option.hint,
    })),
  }));
}
