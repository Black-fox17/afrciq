import { z } from 'zod';

export const UserIdSchema = z.string().uuid().brand<'UserId'>();
export type UserId = z.infer<typeof UserIdSchema>;

export const CareerPathIdSchema = z.string().uuid().brand<'CareerPathId'>();
export type CareerPathId = z.infer<typeof CareerPathIdSchema>;

export const AssessmentIdSchema = z.string().uuid().brand<'AssessmentId'>();
export type AssessmentId = z.infer<typeof AssessmentIdSchema>;

export const OpportunityIdSchema = z.string().uuid().brand<'OpportunityId'>();
export type OpportunityId = z.infer<typeof OpportunityIdSchema>;

export const SessionIdSchema = z.string().uuid().brand<'SessionId'>();
export type SessionId = z.infer<typeof SessionIdSchema>;

export const EventIdSchema = z.string().uuid().brand<'EventId'>();
export type EventId = z.infer<typeof EventIdSchema>;
