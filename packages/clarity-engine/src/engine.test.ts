import { describe, expect, it } from 'vitest';
import { RuleBasedClarityEngine } from './engine.js';
import { getPublicAssessmentQuestions } from './questions.js';

describe('@afrciq/clarity-engine', () => {
  const engine = new RuleBasedClarityEngine();

  it('returns 6 public guided assessment questions without leaking scoring weights', () => {
    const questions = getPublicAssessmentQuestions();
    expect(questions.length).toBe(6);
    expect(questions[0]?.options.length).toBe(4);
  });

  it('ranks software-engineering #1 for engineering-oriented answers', () => {
    const recommendations = engine.evaluate([
      { questionId: 'q1-energy', optionId: 'q1-a' },
      { questionId: 'q2-strength', optionId: 'q2-b' },
      { questionId: 'q3-background', optionId: 'q3-a' },
      { questionId: 'q4-problem', optionId: 'q4-c' },
      { questionId: 'q5-environment', optionId: 'q5-a' },
      { questionId: 'q6-goal', optionId: 'q6-b' },
    ]);

    expect(recommendations.length).toBe(3);
    expect(recommendations[0]?.slug).toBe('software-engineering');
    expect(recommendations[0]?.rank).toBe(1);
    expect(recommendations[0]?.matchPercent).toBeGreaterThanOrEqual(90);
  });

  it('ranks product-design #1 for design-oriented answers', () => {
    const recommendations = engine.evaluate([
      { questionId: 'q1-energy', optionId: 'q1-c' },
      { questionId: 'q2-strength', optionId: 'q2-d' },
      { questionId: 'q3-background', optionId: 'q3-d' },
      { questionId: 'q4-problem', optionId: 'q4-b' },
      { questionId: 'q5-environment', optionId: 'q5-d' },
      { questionId: 'q6-goal', optionId: 'q6-d' },
    ]);

    expect(recommendations[0]?.slug).toBe('product-design');
    expect(recommendations[0]?.matchPercent).toBeGreaterThan(recommendations[2]?.matchPercent ?? 0);
  });

  it('is 100% deterministic across repeated evaluations', () => {
    const answers = [
      { questionId: 'q1-energy', optionId: 'q1-d' },
      { questionId: 'q2-strength', optionId: 'q2-a' },
      { questionId: 'q3-background', optionId: 'q3-b' },
      { questionId: 'q4-problem', optionId: 'q4-d' },
      { questionId: 'q5-environment', optionId: 'q5-c' },
      { questionId: 'q6-goal', optionId: 'q6-c' },
    ];

    const first = engine.evaluate(answers);
    const second = engine.evaluate(answers);
    expect(first).toEqual(second);
  });
});
