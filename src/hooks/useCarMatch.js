import { useQuery } from '@tanstack/react-query';
import api from '../lib/axios';

export function useCarMatch(answers, { enabled = true } = {}) {
  return useQuery({
    queryKey: ['match', answers],
    queryFn: async () => {
      if (answers.length === 0) return { results: [] };
      const { data } = await api.post('/match', { answers });
      return data;
    },
    enabled: enabled && answers.length > 0,
    staleTime: 30_000,
    placeholderData: (prev) => prev,
  });
}

export async function fetchCarMatch(answers) {
  const { data } = await api.post('/match', { answers });
  return data.results;
}
