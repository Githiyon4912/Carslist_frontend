import { useQuery } from '@tanstack/react-query';
import api from '../lib/axios';

export function useQuestions() {
  return useQuery({
    queryKey: ['questions'],
    queryFn: async () => {
      const { data } = await api.get('/questions');
      return data.questions;
    },
    staleTime: Infinity,
  });
}
