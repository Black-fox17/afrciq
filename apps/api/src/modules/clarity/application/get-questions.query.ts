import { Injectable } from '@nestjs/common';
import type { ClarityQuestionsResponse } from '@afrciq/contracts';
import { getPublicAssessmentQuestions } from '@afrciq/clarity-engine';

@Injectable()
export class GetClarityQuestionsQuery {
  public execute(): ClarityQuestionsResponse {
    return {
      questions: [...getPublicAssessmentQuestions()],
    };
  }
}
