import { useMutation } from '@tanstack/react-query';
import api from '../lib/axios';

export function useForgotPassword() {
  return useMutation({
    mutationFn: async ({ email }) => {
      const { data } = await api.post('/auth/forgot-password', { email });
      return data;
    },
  });
}

export function useResetPassword() {
  return useMutation({
    mutationFn: async ({ token, password }) => {
      const { data } = await api.post('/auth/reset-password', { token, password });
      return data;
    },
  });
}

export function useChangePassword() {
  return useMutation({
    mutationFn: async ({ currentPassword, newPassword }) => {
      const { data } = await api.post('/auth/change-password', {
        currentPassword,
        newPassword,
      });
      return data;
    },
  });
}
