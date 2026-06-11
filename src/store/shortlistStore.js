import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useShortlistStore = create(
  persist(
    (set) => ({
      results: [],
      answers: [],

      setResults: (results, answers) => set({ results, answers }),

      clear: () => set({ results: [], answers: [] }),
    }),
    { name: 'car-advisor-shortlist' }
  )
);
