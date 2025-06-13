import { defineStore } from 'pinia';
import type { Nullable } from '../types/nullable.type.ts';
import type { UserDto } from '../dtos/user.dto.ts';
import { removeAuthTokensFromCookies } from '../utils/auth.utils.ts';
import { userGateway } from '../../../config/gateways.config.ts';

interface AuthStoreInterface {
  connectedUser: Nullable<UserDto>;
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthStoreInterface => ({
    connectedUser: null,
  }),
  getters: {
    isAuthenticated(state) {
      return !!state.connectedUser;
    },
  },
  actions: {
    async reloadIdentity() {
      try {
        this.connectedUser = await userGateway.reloadIdentity();
      } catch (error) {
        this.connectedUser = null;
      }
    },
    logout() {
      this.connectedUser = null;
      removeAuthTokensFromCookies();
    },
  },
});
