import { useEffect } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import api from '../lib/axios';
import { useAuthStore } from '../store/authStore';

export function useAuth() {
  const { user, token, setAuth, updateUser, logout } = useAuthStore();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const meQuery = useQuery({
    queryKey: ['auth', 'me'],
    queryFn: async () => {
      const { data } = await api.get('/auth/me');
      return data.user;
    },
    enabled: Boolean(token),
    retry: false,
  });

  useEffect(() => {
    if (meQuery.data) {
      updateUser(meQuery.data);
    }
  }, [meQuery.data, updateUser]);

  useEffect(() => {
    if (meQuery.isError && meQuery.error?.response?.status === 401) {
      logout();
      queryClient.clear();
    }
  }, [meQuery.isError, meQuery.error, logout, queryClient]);

  const loginMutation = useMutation({
    mutationFn: async ({ email, password }) => {
      const { data } = await api.post('/auth/login', { email, password });
      return data;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
  });

  const registerMutation = useMutation({
    mutationFn: async ({ email, password }) => {
      const { data } = await api.post('/auth/register', { email, password });
      return data;
    },
    onSuccess: (data) => {
      setAuth(data.user, data.token);
      queryClient.invalidateQueries({ queryKey: ['auth'] });
    },
  });

  const updateProfileMutation = useMutation({
    mutationFn: async ({ name }) => {
      const { data } = await api.patch('/auth/profile', { name });
      return data.user;
    },
    onSuccess: (updatedUser) => {
      updateUser(updatedUser);
      queryClient.setQueryData(['auth', 'me'], updatedUser);
    },
  });

  const handleLogout = () => {
    logout();
    queryClient.clear();
    navigate('/');
  };

  return {
    user,
    token,
    isAuthenticated: Boolean(token),
    meQuery,
    login: loginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    updateProfile: updateProfileMutation.mutateAsync,
    isUpdatingProfile: updateProfileMutation.isPending,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
    authError: loginMutation.error || registerMutation.error,
    logout: handleLogout,
  };
}
