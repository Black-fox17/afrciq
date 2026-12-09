import { Inject, Injectable } from '@nestjs/common';
import {
  ok,
  type ClarityResult,
  type DomainError,
  type Result,
  type SubmitAssessmentRequest,
  type UserId,
} from '@afrciq/contracts';
import type { CareerRecommendationEngine } from '@afrciq/clarity-engine';
import {
  ASSESSMENT_REPOSITORY_PORT,
  CLARITY_ENGINE_PORT,
  toClarityResult,
  type AssessmentRepositoryPort,
} from '../domain/clarity.types.js';

@Injectable()
export class SubmitAssessmentCommand {
  constructor(
    @Inject(CLARITY_ENGINE_PORT)
    private readonly clarityEngine: CareerRecommendationEngine,
    @Inject(ASSESSMENT_REPOSITORY_PORT)
    private readonly assessmentRepository: AssessmentRepositoryPort,
  ) {}

  public async execute(
    userId: UserId,
    input: SubmitAssessmentRequest,
  ): Promise<Result<ClarityResult, DomainError>> {
    const recommendations = this.clarityEngine.evaluate(input.answers);

    const record = await this.assessmentRepository.create({
      userId,
      engineVersion: this.clarityEngine.version,
      answers: input.answers,
      recommendations,
    });

    return ok(toClarityResult(record));
  }
}
