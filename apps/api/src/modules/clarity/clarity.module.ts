import { Module } from '@nestjs/common';
import { RuleBasedClarityEngine, type CareerRecommendationEngine } from '@afrciq/clarity-engine';
import { AuthModule } from '../auth/auth.module.js';
import { GetLatestAssessmentQuery } from './application/get-latest-assessment.query.js';
import { GetClarityQuestionsQuery } from './application/get-questions.query.js';
import { SubmitAssessmentCommand } from './application/submit-assessment.command.js';
import {
  ASSESSMENT_REPOSITORY_PORT,
  CLARITY_ENGINE_PORT,
} from './domain/clarity.types.js';
import { DrizzleAssessmentRepository } from './infrastructure/drizzle-assessment.repository.js';
import { ClarityController } from './presentation/clarity.controller.js';

@Module({
  imports: [AuthModule],
  controllers: [ClarityController],
  providers: [
    GetClarityQuestionsQuery,
    SubmitAssessmentCommand,
    GetLatestAssessmentQuery,
    {
      provide: CLARITY_ENGINE_PORT,
      useFactory: (): CareerRecommendationEngine => new RuleBasedClarityEngine(),
    },
    {
      provide: ASSESSMENT_REPOSITORY_PORT,
      useClass: DrizzleAssessmentRepository,
    },
  ],
})
export class ClarityModule {}
