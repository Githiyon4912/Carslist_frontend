import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import api from '../lib/axios';
import { useAuthStore } from '../store/authStore';

export function useSaveShortlist() {
  const queryClient = useQueryClient();
  const isAuthenticated = Boolean(useAuthStore((s) => s.token));

  return useMutation({
    mutationFn: async ({ carIds, answers }) => {
      const { data } = await api.post('/shortlists', { carIds, answers });
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['savedShortlists'] });
    },
    meta: { requiresAuth: isAuthenticated },
  });
}

export function useSavedShortlists() {
  const token = useAuthStore((s) => s.token);

  return useQuery({
    queryKey: ['savedShortlists'],
    queryFn: async () => {
      const { data } = await api.get('/shortlists/mine');
      return data.shortlists;
    },
    enabled: Boolean(token),
  });
}

export function useSharedShortlist(shareToken) {
  return useQuery({
    queryKey: ['sharedShortlist', shareToken],
    queryFn: async () => {
      const { data } = await api.get(`/shortlists/share/${shareToken}`);
      return data;
    },
    enabled: Boolean(shareToken),
  });
}
