import { z } from 'zod';
import {
  AssessmentIdSchema,
  CareerPathIdSchema,
  OpportunityIdSchema,
  UserIdSchema,
  type EventId,
} from './branded-id.js';

export const UserRoleSchema = z.enum(['USER', 'ADMIN']);
export type UserRole = z.infer<typeof UserRoleSchema>;

export const ExperienceLevelSchema = z.enum([
  'STUDENT',
  'EARLY_CAREER',
  'CAREER_SWITCHER',
  'GROWTH_DRIVEN',
]);
export type ExperienceLevel = z.infer<typeof ExperienceLevelSchema>;

export const OpportunityTypeSchema = z.enum(['JOB', 'INTERNSHIP', 'ENTRY_LEVEL']);
export type OpportunityType = z.infer<typeof OpportunityTypeSchema>;

export const UserRegisteredPayloadSchema = z.object({
  userId: UserIdSchema,
  role: UserRoleSchema,
  registeredAt: z.string().datetime(),
});

export const AssessmentStartedPayloadSchema = z.object({
  assessmentId: AssessmentIdSchema,
  userId: UserIdSchema,
  startedAt: z.string().datetime(),
});

export const AssessmentCompletedPayloadSchema = z.object({
  assessmentId: AssessmentIdSchema,
  userId: UserIdSchema,
  recommendedCareerPathIds: z.array(CareerPathIdSchema).min(2).max(3),
  completedAt: z.string().datetime(),
});

export const ProfileCompletedPayloadSchema = z.object({
  userId: UserIdSchema,
  selectedCareerPathId: CareerPathIdSchema,
  experienceLevel: ExperienceLevelSchema,
  completedAt: z.string().datetime(),
});

export const OpportunityPublishedPayloadSchema = z.object({
  opportunityId: OpportunityIdSchema,
  careerPathId: CareerPathIdSchema,
  opportunityType: OpportunityTypeSchema,
  publishedAt: z.string().datetime(),
});

export const OpportunityViewedPayloadSchema = z.object({
  opportunityId: OpportunityIdSchema,
  userId: UserIdSchema,
  viewedAt: z.string().datetime(),
});

export const DomainEventSchemas = {
  'user.registered': UserRegisteredPayloadSchema,
  'assessment.started': AssessmentStartedPayloadSchema,
  'assessment.completed': AssessmentCompletedPayloadSchema,
  'profile.completed': ProfileCompletedPayloadSchema,
  'opportunity.published': OpportunityPublishedPayloadSchema,
  'opportunity.viewed': OpportunityViewedPayloadSchema,
};

export type DomainEventName = keyof typeof DomainEventSchemas;

export type DomainEventMap = {
  [K in DomainEventName]: z.infer<(typeof DomainEventSchemas)[K]>;
};

export interface DomainEventEnvelope<K extends DomainEventName = DomainEventName> {
  readonly eventId: EventId;
  readonly eventName: K;
  readonly occurredAt: string;
  readonly payload: DomainEventMap[K];
}

export const HealthCheckResponseSchema = z.object({
  status: z.enum(['ok', 'degraded']),
  service: z.string(),
  timestamp: z.string().datetime(),
  database: z.enum(['connected', 'unconfigured']),
});
export type HealthCheckResponse = z.infer<typeof HealthCheckResponseSchema>;
