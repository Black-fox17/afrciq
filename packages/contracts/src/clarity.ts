import { z } from 'zod';
import { AssessmentIdSchema } from './branded-id.js';

export const ClarityDimensionSchema = z.enum(['skills', 'interests', 'background', 'goals']);
export type ClarityDimension = z.infer<typeof ClarityDimensionSchema>;

export const CareerPathSlugSchema = z.enum([
  'product-strategy',
  'software-engineering',
  'data-analytics',
  'growth-operations',
  'fintech-finance',
  'product-design',
]);
export type CareerPathSlug = z.infer<typeof CareerPathSlugSchema>;

export const AssessmentOptionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  hint: z.string().min(1),
});
export type AssessmentOption = z.infer<typeof AssessmentOptionSchema>;

export const AssessmentQuestionSchema = z.object({
  id: z.string().min(1),
  dimension: ClarityDimensionSchema,
  prompt: z.string().min(1),
  options: z.array(AssessmentOptionSchema).min(2).max(6),
});
export type AssessmentQuestion = z.infer<typeof AssessmentQuestionSchema>;

export const AssessmentAnswerSchema = z.object({
  questionId: z.string().min(1),
  optionId: z.string().min(1),
});
export type AssessmentAnswer = z.infer<typeof AssessmentAnswerSchema>;

export const SubmitAssessmentRequestSchema = z.object({
  answers: z.array(AssessmentAnswerSchema).min(4).max(20),
});
export type SubmitAssessmentRequest = z.infer<typeof SubmitAssessmentRequestSchema>;

export const CareerRecommendationSchema = z.object({
  rank: z.number().int().min(1).max(3),
  slug: CareerPathSlugSchema,
  title: z.string().min(1),
  matchPercent: z.number().int().min(1).max(100),
  rationale: z.string().min(1),
  focusSkills: z.array(z.string()).min(2).max(5),
  starterRoles: z.array(z.string()).min(2).max(4),
});
export type CareerRecommendation = z.infer<typeof CareerRecommendationSchema>;

export const ClarityResultSchema = z.object({
  assessmentId: AssessmentIdSchema,
  completedAt: z.string().datetime(),
  engineVersion: z.string().min(1),
  recommendations: z.array(CareerRecommendationSchema).min(2).max(3),
});
export type ClarityResult = z.infer<typeof ClarityResultSchema>;

export const ClarityQuestionsResponseSchema = z.object({
  questions: z.array(AssessmentQuestionSchema),
});
export type ClarityQuestionsResponse = z.infer<typeof ClarityQuestionsResponseSchema>;
