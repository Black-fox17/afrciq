import type {
  AssessmentAnswer,
  CareerPathSlug,
  CareerRecommendation,
} from '@afrciq/contracts';
import { CAREER_PATH_CATALOG, type CareerPathDefinition } from './career-catalog.js';
import { CLARITY_QUESTIONS } from './questions.js';

export interface CareerRecommendationEngine {
  readonly version: string;
  evaluate(answers: readonly AssessmentAnswer[]): readonly CareerRecommendation[];
}

interface ScoredCareerPath {
  readonly definition: CareerPathDefinition;
  readonly rawScore: number;
}

function createInitialScores(): Record<CareerPathSlug, number> {
  return {
    'product-strategy': 0,
    'software-engineering': 0,
    'data-analytics': 0,
    'growth-operations': 0,
    'fintech-finance': 0,
    'product-design': 0,
  };
}

/**
 * Pure, zero-IO Rule-Based Career Clarity Engine (MVP v1).
 * Designed behind `CareerRecommendationEngine` so an AI-assisted scorer
 * can be plugged in later with zero refactoring of callers.
 */
export class RuleBasedClarityEngine implements CareerRecommendationEngine {
  public readonly version = 'rule-engine-v1';

  public evaluate(answers: readonly AssessmentAnswer[]): readonly CareerRecommendation[] {
    const scores = createInitialScores();

    for (const answer of answers) {
      const question = CLARITY_QUESTIONS.find((item) => item.id === answer.questionId);
      if (!question) {
        continue;
      }

      const option = question.options.find((item) => item.id === answer.optionId);
      if (!option) {
        continue;
      }

      for (const definition of CAREER_PATH_CATALOG) {
        const weight = option.weights[definition.slug];
        if (weight !== undefined) {
          scores[definition.slug] += weight;
        }
      }
    }

    const ranked: ScoredCareerPath[] = CAREER_PATH_CATALOG.map((definition) => ({
      definition,
      rawScore: scores[definition.slug],
    })).sort((left, right) => {
      if (right.rawScore !== left.rawScore) {
        return right.rawScore - left.rawScore;
      }
      return left.definition.slug.localeCompare(right.definition.slug);
    });

    const topThree = ranked.slice(0, 3);
    const highestRaw = Math.max(topThree[0]?.rawScore ?? 1, 1);

    return topThree.map((entry, index): CareerRecommendation => {
      const ratio = entry.rawScore / highestRaw;
      const calibratedPercent = Math.min(97, Math.max(72, Math.round(74 + ratio * 22)));

      return {
        rank: index + 1,
        slug: entry.definition.slug,
        title: entry.definition.title,
        matchPercent: calibratedPercent,
        rationale: entry.definition.rationale,
        focusSkills: [...entry.definition.focusSkills],
        starterRoles: [...entry.definition.starterRoles],
      };
    });
  }
}
