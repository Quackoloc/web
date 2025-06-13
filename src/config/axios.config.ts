import axios, { HttpStatusCode } from 'axios';
import { useAuthStore } from '../app/core/stores/auth.store.ts';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true,
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response.status === HttpStatusCode.Unauthorized) {
      const authStore = useAuthStore();
      authStore.logout();
      return { data: null };
    }

    return Promise.reject(error);
  }
);
