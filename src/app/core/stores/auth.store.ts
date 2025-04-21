import { defineStore } from 'pinia';
import type { Nullable } from '../types/nullable.type.ts';
import type { UserDto } from '../dtos/user.dto.ts';
import { apiClient } from '../../../config/axios.config.ts';
import { removeAuthTokensFromCookies, shouldReloadToken } from '../utils/auth.utils.ts';
import { userGateway } from '../../../config/gateways.config.ts';

interface AuthStoreInterface {
  accessToken: Nullable<string>;
  refreshToken: Nullable<string>;
  connectedUser: Nullable<UserDto>;
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthStoreInterface => ({
    accessToken: null,
    refreshToken: null,
    connectedUser: null,
  }),
  getters: {
    isAuthenticated(state) {
      return !!state.accessToken && !shouldReloadToken(state.accessToken);
    },
  },
  actions: {
    setAccessToken(accessToken: string) {
      this.accessToken = accessToken;
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${accessToken}`;
    },
    setRefreshToken(refreshToken: string) {
      this.refreshToken = refreshToken;
    },
    async reloadIdentity() {
      this.connectedUser = await userGateway.reloadIdentity();
    },
    logout() {
      this.accessToken = null;
      this.refreshToken = null;
      this.connectedUser = null;
      removeAuthTokensFromCookies();
    },
  },
});
