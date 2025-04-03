import axios, { HttpStatusCode } from 'axios';
import { useAuthStore } from '../app/core/stores/auth.store.ts';

export const apiClient = axios.create({
  baseURL: 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response.status === HttpStatusCode.Unauthorized) {
      const authStore = useAuthStore();
      authStore.logout();
    }
  }
);
