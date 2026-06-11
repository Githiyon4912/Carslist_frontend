import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useQuestionnaireStore = create(
  persist(
    (set, get) => ({
      questions: [],
      currentStep: 0,
      answers: {},

      setQuestions: (questions) => set({ questions }),

      setAnswer: (questionId, value) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: value },
        })),

      toggleMultiAnswer: (questionId, value) =>
        set((state) => {
          const current = state.answers[questionId] || [];
          const next = current.includes(value)
            ? current.filter((v) => v !== value)
            : [...current, value];
          return { answers: { ...state.answers, [questionId]: next } };
        }),

      nextStep: () => {
        const { currentStep, questions } = get();
        if (currentStep < questions.length - 1) {
          set({ currentStep: currentStep + 1 });
          return true;
        }
        return false;
      },

      prevStep: () => {
        const { currentStep } = get();
        if (currentStep > 0) {
          set({ currentStep: currentStep - 1 });
        }
      },

      goToStep: (step) => set({ currentStep: step }),

      getAnswersArray: () => {
        const { answers } = get();
        return Object.entries(answers)
          .filter(([, value]) => {
            if (Array.isArray(value)) return value.length > 0;
            return value !== undefined && value !== null && value !== '';
          })
          .map(([questionId, value]) => ({ questionId, value }));
      },

      isStepComplete: (question) => {
        const value = get().answers[question.id];
        if (question.optional) return true;
        if (question.type === 'multi') return true;
        if (question.type === 'range') return typeof value === 'number';
        return value !== undefined && value !== '';
      },

      reset: () => set({ currentStep: 0, answers: {} }),

      hydrateFromAnswers: (answersArray) => {
        const answers = Object.fromEntries(
          answersArray.map((a) => [a.questionId, a.value])
        );
        set({ answers, currentStep: 0 });
      },
    }),
    {
      name: 'car-advisor-questionnaire',
      partialize: (state) => ({
        answers: state.answers,
        currentStep: state.currentStep,
      }),
    }
  )
);
