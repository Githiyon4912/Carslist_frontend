import { useCallback } from 'react';
import { useShortlistStore } from '../store/shortlistStore';
import { fetchCarMatch } from './useCarMatch';

export function useShortlist() {
  const { results, answers, setResults, clear } = useShortlistStore();

  const getMatchForCar = useCallback(
    (carId) => results.find((r) => r.car._id === carId),
    [results]
  );

  const refreshShortlist = useCallback(async () => {
    if (answers.length === 0) return;
    const fresh = await fetchCarMatch(answers);
    setResults(fresh, answers);
    return fresh;
  }, [answers, setResults]);

  return {
    results,
    answers,
    setResults,
    clear,
    getMatchForCar,
    refreshShortlist,
  };
}
