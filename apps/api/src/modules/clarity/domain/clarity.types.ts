import type {
  AssessmentAnswer,
  AssessmentId,
  CareerRecommendation,
  ClarityResult,
  UserId,
} from '@afrciq/contracts';

export interface CreateAssessmentInput {
  readonly userId: UserId;
  readonly engineVersion: string;
  readonly answers: readonly AssessmentAnswer[];
  readonly recommendations: readonly CareerRecommendation[];
}

export interface AssessmentRecord {
  readonly id: AssessmentId;
  readonly userId: UserId;
  readonly engineVersion: string;
  readonly recommendations: readonly CareerRecommendation[];
  readonly createdAt: Date;
}

export interface AssessmentRepositoryPort {
  create(input: CreateAssessmentInput): Promise<AssessmentRecord>;
  findLatestByUserId(userId: UserId): Promise<AssessmentRecord | null>;
}

export const ASSESSMENT_REPOSITORY_PORT = Symbol('ASSESSMENT_REPOSITORY_PORT');
export const CLARITY_ENGINE_PORT = Symbol('CLARITY_ENGINE_PORT');

export function toClarityResult(record: AssessmentRecord): ClarityResult {
  return {
    assessmentId: record.id,
    completedAt: record.createdAt.toISOString(),
    engineVersion: record.engineVersion,
    recommendations: [...record.recommendations],
  };
}
