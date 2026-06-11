import { useEffect, useCallback, useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { useQuestions } from '../hooks/useQuestions';
import { useCarMatch, fetchCarMatch } from '../hooks/useCarMatch';
import { useDebouncedValue } from '../hooks/useDebouncedValue';
import { useQuestionnaireStore } from '../store/questionnaireStore';
import { useShortlistStore } from '../store/shortlistStore';
import AppHeader from '../components/layout/AppHeader';
import ProgressBar from '../components/questionnaire/ProgressBar';
import StepCard from '../components/questionnaire/StepCard';
import LivePreviewStrip from '../components/questionnaire/LivePreviewStrip';

export default function Questionnaire() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEditMode = searchParams.get('edit') === '1';
  const { data: questions = [], isLoading, error } = useQuestions();
  const {
    currentStep,
    answers,
    setQuestions,
    setAnswer,
    toggleMultiAnswer,
    nextStep,
    prevStep,
    getAnswersArray,
    isStepComplete,
    hydrateFromAnswers,
  } = useQuestionnaireStore();
  const setResults = useShortlistStore((s) => s.setResults);
  const savedAnswers = useShortlistStore((s) => s.answers);
  const [direction, setDirection] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (questions.length > 0) {
      setQuestions(questions);
    }
  }, [questions, setQuestions]);

  useEffect(() => {
    if (isEditMode && savedAnswers.length > 0) {
      hydrateFromAnswers(savedAnswers);
    }
  }, [isEditMode, savedAnswers, hydrateFromAnswers]);

  useEffect(() => {
    const first = questions[0];
    if (first?.type === 'range' && answers[first.id] === undefined) {
      setAnswer(first.id, first.default);
    }
  }, [questions, answers, setAnswer]);

  const answersArray = useMemo(() => getAnswersArray(), [answers, getAnswersArray]);
  const debouncedAnswers = useDebouncedValue(
    useMemo(() => JSON.stringify(answersArray), [answersArray]),
    400
  );
  const debouncedAnswersParsed = useMemo(
    () => (debouncedAnswers ? JSON.parse(debouncedAnswers) : []),
    [debouncedAnswers]
  );
  const { data: matchData, isLoading: matchLoading, isFetching } = useCarMatch(
    debouncedAnswersParsed,
    { enabled: debouncedAnswersParsed.length > 0 }
  );

  const currentQuestion = questions[currentStep];
  const isLastStep = currentStep === questions.length - 1;
  const canProceed = currentQuestion ? isStepComplete(currentQuestion) : false;

  const handleNext = useCallback(async () => {
    if (!canProceed) return;

    if (isLastStep) {
      setSubmitting(true);
      try {
        const finalAnswers = getAnswersArray();
        const results = await fetchCarMatch(finalAnswers);
        setResults(results, finalAnswers);
        navigate('/shortlist');
      } catch {
        setSubmitting(false);
      }
      return;
    }

    setDirection(1);
    nextStep();
  }, [canProceed, isLastStep, getAnswersArray, setResults, navigate, nextStep]);

  const handleBack = () => {
    setDirection(-1);
    prevStep();
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Enter' && canProceed && !submitting) {
        e.preventDefault();
        handleNext();
      }
      if (e.key === 'ArrowLeft' && currentStep > 0) {
        handleBack();
      }
      if (e.key === 'ArrowRight' && canProceed) {
        handleNext();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [canProceed, currentStep, handleNext, submitting]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-ink-muted">Loading questions…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6">
        <p className="text-center text-red-600">
          Could not load questions. Is the API running on port 5000?
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-surface">
      <div className="relative">
        <AppHeader />
        <button
          type="button"
          onClick={() => navigate(isEditMode ? '/shortlist' : '/')}
          className="absolute right-4 top-3 z-[60] text-sm font-medium text-ink-muted hover:text-ink sm:right-6 sm:top-4"
        >
          {isEditMode ? 'Cancel' : 'Exit'}
        </button>
      </div>

      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
        {!isEditMode && (
          <div className="mb-6">
            <p className="text-sm font-bold uppercase tracking-widest text-accent">
              Guided match finder
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Find your perfect car
            </h1>
            <p className="mt-2 text-sm text-ink-muted">
              Answer a few questions — we&apos;ll score every car for you.
            </p>
          </div>
        )}
        {isEditMode && (
          <>
            <h1 className="font-display text-2xl font-bold text-ink">Refine your match</h1>
            <p className="mt-2 mb-4 rounded-xl border border-accent/20 bg-accent-soft px-4 py-3 text-sm text-ink">
              Tweak any answer — your shortlist will re-rank when you finish.
            </p>
          </>
        )}

        <ProgressBar current={currentStep} total={questions.length} />

        <div className="mt-8">
          <AnimatePresence mode="wait" custom={direction}>
            {currentQuestion && (
              <StepCard
                question={currentQuestion}
                value={answers[currentQuestion.id]}
                onChange={(val) => setAnswer(currentQuestion.id, val)}
                onToggleMulti={(val) => toggleMultiAnswer(currentQuestion.id, val)}
                direction={direction}
              />
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="rounded-full px-6 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink disabled:opacity-30"
          >
            Back
          </button>
          <button
            type="button"
            onClick={handleNext}
            disabled={!canProceed || submitting}
            className="rounded-xl bg-accent px-8 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-500/25 transition hover:bg-accent-hover disabled:opacity-50"
          >
            {submitting
              ? 'Finding matches…'
              : isLastStep
                ? isEditMode
                  ? 'Update shortlist'
                  : 'See my shortlist'
                : 'Continue'}
          </button>
        </div>

        <div className="mt-10">
          <LivePreviewStrip
            results={matchData?.results?.slice(0, 3) ?? []}
            isLoading={matchLoading}
            isFetching={isFetching}
          />
        </div>
      </main>
    </div>
  );
}
