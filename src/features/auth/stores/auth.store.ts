import { defineStore } from 'pinia';
import type { Nullable } from '../../../types/nullable.type.ts';
import type { UserDto } from '../../profile/dtos/user.dto.ts';
import { authGateway, userGateway } from '../../../config/gateways.config.ts';
import type { UpdateProfileDto } from '../../profile/dtos/update-profile.dto.ts';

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
      this.connectedUser = await userGateway.reloadIdentity().catch(() => null);
    },
    async updateProfile(dto: UpdateProfileDto) {
      await userGateway.updateProfile(dto);
      await this.reloadIdentity();
    },
    async resetPassword(newPassword: string) {
      await userGateway.resetPassword(newPassword);
    },
    async logout() {
      await authGateway.logout();
      this.connectedUser = null;
    },
  },
});
