import { useQuery } from '@tanstack/react-query';
import api from '../lib/axios';

export function useCars(params = {}, { enabled = true } = {}) {
  return useQuery({
    queryKey: ['cars', params],
    queryFn: async () => {
      const { data } = await api.get('/cars', { params });
      return data;
    },
    enabled,
    staleTime: 60_000,
  });
}

export function useCarFilters() {
  return useQuery({
    queryKey: ['cars', 'filters'],
    queryFn: async () => {
      const { data } = await api.get('/cars/filters');
      return data;
    },
    staleTime: Infinity,
  });
}
