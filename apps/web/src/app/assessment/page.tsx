'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Sparkles } from 'lucide-react';
import type {
  AssessmentAnswer,
  AssessmentQuestion,
  CareerRecommendation,
  ClarityResult,
} from '@afrciq/contracts';
import { AfrciqMark } from '@/components/brand/afrciq-mark';
import { getApiGateway } from '@/lib/api-gateway';

export default function AssessmentPage() {
  const [questions, setQuestions] = useState<readonly AssessmentQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<readonly AssessmentAnswer[]>([]);
  const [result, setResult] = useState<ClarityResult | null>(null);
  const [selectedSlug, setSelectedSlug] = useState<CareerRecommendation['slug'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void getApiGateway()
      .getClarityQuestions()
      .then((response) => {
        if (!active) {
          return;
        }
        if (response.ok) {
          setQuestions(response.data);
        } else {
          setErrorMessage(response.message);
        }
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const currentQuestion = questions[currentIndex];
  const currentAnswer = currentQuestion
    ? answers.find((item) => item.questionId === currentQuestion.id)?.optionId
    : undefined;

  const progressPercent =
    questions.length > 0 ? Math.round(((currentIndex + 1) / questions.length) * 100) : 0;

  function handleSelectOption(questionId: string, optionId: string): void {
    const filtered = answers.filter((item) => item.questionId !== questionId);
    const updated: readonly AssessmentAnswer[] = [...filtered, { questionId, optionId }];
    setAnswers(updated);
    setErrorMessage(null);

    if (currentIndex < questions.length - 1) {
      setTimeout(() => {
        setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1));
      }, 180);
    }
  }

  async function handleFinish(): Promise<void> {
    if (answers.length < questions.length) {
      setErrorMessage('Please answer all questions to get your career matches.');
      return;
    }

    setSubmitting(true);
    setErrorMessage(null);
    const response = await getApiGateway().submitClarityAssessment({
      answers: [...answers],
    });
    setSubmitting(false);

    if (!response.ok) {
      setErrorMessage(response.message);
      return;
    }

    setResult(response.data);
    setSelectedSlug(response.data.recommendations[0]?.slug ?? null);
  }

  function handleRetake(): void {
    setResult(null);
    setSelectedSlug(null);
    setAnswers([]);
    setCurrentIndex(0);
    setErrorMessage(null);
  }

  const activeRecommendation = result
    ? (result.recommendations.find((item) => item.slug === selectedSlug) ??
      result.recommendations[0])
    : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-sand bg-dot-sand text-ink">
      {/* Minimal Header */}
      <header className="mx-auto flex w-full max-w-3xl items-center justify-between px-5 py-6 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5 focus:outline-none">
          <AfrciqMark size={30} variant="forest" />
          <span className="text-base font-bold tracking-tight text-forest">Africiq</span>
        </Link>

        {!result && questions.length > 0 && (
          <span className="font-mono text-xs font-semibold text-forest">
            0{currentIndex + 1} / 0{questions.length}
          </span>
        )}
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 pb-16 sm:px-8">
        {loading && (
          <div className="rounded-3xl border border-border bg-surface p-8 text-center">
            <p className="text-sm font-medium text-ink-muted">Preparing your assessment...</p>
          </div>
        )}

        {!loading && !result && currentQuestion && (
          <div className="w-full">
            {/* Progress Track */}
            <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-sand-deep">
              <div
                className="h-full rounded-full bg-ember transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div
              key={currentQuestion.id}
              className="animate-stage-swap rounded-3xl border border-border bg-surface p-6 shadow-[0_18px_48px_-20px_rgba(20,51,43,0.14)] sm:p-10"
            >
              <span className="font-mono text-[11px] font-semibold tracking-wider text-ember uppercase">
                {currentQuestion.dimension}
              </span>

              <h1 className="mt-3 text-2xl leading-snug font-bold tracking-[-0.03em] text-forest sm:text-3xl">
                {currentQuestion.prompt}
              </h1>

              <div className="mt-7 grid grid-cols-1 gap-3">
                {currentQuestion.options.map((option) => {
                  const isSelected = currentAnswer === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => {
                        handleSelectOption(currentQuestion.id, option.id);
                      }}
                      className={`group flex items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all active:scale-[0.99] sm:p-5 ${
                        isSelected
                          ? 'border-forest bg-forest text-sand shadow-md'
                          : 'border-border bg-sand/50 text-ink hover:border-ember/60 hover:bg-surface'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-semibold sm:text-base">{option.label}</p>
                        <p
                          className={`mt-1 text-xs ${
                            isSelected ? 'text-sand/75' : 'text-ink-muted'
                          }`}
                        >
                          {option.hint}
                        </p>
                      </div>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          isSelected
                            ? 'border-ember bg-ember text-white'
                            : 'border-border-strong bg-surface'
                        }`}
                      >
                        {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              {errorMessage && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl bg-ember-soft px-4 py-2.5 text-xs font-medium text-ember-hover"
                >
                  {errorMessage}
                </p>
              )}

              <div className="mt-8 flex items-center justify-between gap-3">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => {
                    setCurrentIndex((prev) => Math.max(prev - 1, 0));
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-ink-muted transition-colors hover:text-forest disabled:opacity-35"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back
                </button>

                {currentIndex === questions.length - 1 ? (
                  <button
                    type="button"
                    disabled={submitting || !currentAnswer}
                    onClick={() => void handleFinish()}
                    className="inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(224,90,43,0.6)] transition-all hover:bg-ember-hover active:scale-[0.98] disabled:opacity-50"
                  >
                    {submitting ? 'Analyzing matches...' : 'See my career paths'}
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    disabled={!currentAnswer}
                    onClick={() => {
                      setCurrentIndex((prev) => Math.min(prev + 1, questions.length - 1));
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold text-sand transition-colors hover:bg-forest-soft disabled:opacity-35"
                  >
                    Next
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Career Clarity Results Screen */}
        {result && activeRecommendation && (
          <div className="animate-stage-swap space-y-6">
            <div className="rounded-[1.75rem] bg-forest p-6 text-sand shadow-[0_24px_60px_-20px_rgba(20,51,43,0.38)] sm:p-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-ochre uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Your Top 3 Career Paths
                </span>
                <button
                  type="button"
                  onClick={handleRetake}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium text-sand transition-colors hover:bg-white/20"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Retake
                </button>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">
                {activeRecommendation.title}
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-sand/80 sm:text-base">
                {activeRecommendation.rationale}
              </p>

              {/* Top 3 Ranked Switcher */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {result.recommendations.map((rec) => {
                  const isSelected = rec.slug === activeRecommendation.slug;
                  return (
                    <button
                      key={rec.slug}
                      type="button"
                      onClick={() => {
                        setSelectedSlug(rec.slug);
                      }}
                      className={`rounded-2xl p-4 text-left transition-all ${
                        isSelected
                          ? 'bg-sand text-forest shadow-lg'
                          : 'bg-white/[0.06] text-sand hover:bg-white/[0.12]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-mono text-xs font-semibold ${
                            isSelected ? 'text-ember' : 'text-sand/50'
                          }`}
                        >
                          0{rec.rank}
                        </span>
                        <span
                          className={`font-mono text-xs font-bold ${
                            isSelected ? 'text-ember' : 'text-ochre'
                          }`}
                        >
                          {rec.matchPercent}%
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-bold leading-snug">{rec.title}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Detail Breakdown Card for Selected Path */}
            <div className="rounded-3xl border border-border bg-surface p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-ink-subtle uppercase">
                    Focus Skills to Build
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {activeRecommendation.focusSkills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-border bg-sand px-3 py-1.5 text-xs font-semibold text-forest"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[11px] font-semibold tracking-wider text-ink-subtle uppercase">
                    Target Starter Roles
                  </p>
                  <ul className="mt-3 space-y-2">
                    {activeRecommendation.starterRoles.map((role) => (
                      <li
                        key={role}
                        className="flex items-center gap-2 text-sm font-medium text-forest"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-ember" aria-hidden="true" />
                        {role}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
                <p className="text-xs text-ink-muted">
                  Next: Lock in <strong className="text-forest">{activeRecommendation.title}</strong>{' '}
                  to build your structured profile.
                </p>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 rounded-full bg-ember px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgba(224,90,43,0.6)] transition-all hover:bg-ember-hover"
                >
                  Lock in path
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
