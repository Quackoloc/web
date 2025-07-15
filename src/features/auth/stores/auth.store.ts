import { defineStore } from 'pinia';
import type { Nullable } from '../../../types/nullable.type.ts';
import type { UserDto } from '../../profile/dtos/user.dto.ts';
import { authGateway, userGateway } from '../../../config/gateways.config.ts';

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
    async logout() {
      await authGateway.logout();
      this.connectedUser = null;
    },
  },
});
