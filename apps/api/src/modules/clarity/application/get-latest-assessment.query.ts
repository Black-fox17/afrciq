import { Inject, Injectable } from '@nestjs/common';
import {
  err,
  ok,
  type ClarityResult,
  type DomainError,
  type Result,
  type UserId,
} from '@afrciq/contracts';
import {
  ASSESSMENT_REPOSITORY_PORT,
  toClarityResult,
  type AssessmentRepositoryPort,
} from '../domain/clarity.types.js';

@Injectable()
export class GetLatestAssessmentQuery {
  constructor(
    @Inject(ASSESSMENT_REPOSITORY_PORT)
    private readonly assessmentRepository: AssessmentRepositoryPort,
  ) {}

  public async execute(userId: UserId): Promise<Result<ClarityResult, DomainError>> {
    const record = await this.assessmentRepository.findLatestByUserId(userId);
    if (!record) {
      return err({
        code: 'NOT_FOUND',
        resource: 'assessment',
        message: 'No completed career assessment found for this account.',
      });
    }

    return ok(toClarityResult(record));
  }
}
