import { apiClient } from '../../../config/axios.config.ts';
import type { UserDto } from '../dtos/user.dto.ts';
import { UserGateway } from '../gateways/user.gateway.ts';

export class HttpUserGateway extends UserGateway {
  constructor() {
    super();
  }

  async reloadIdentity(): Promise<UserDto> {
    const response = await apiClient.get<UserDto>('/users/@me');
    return response.data;
  }

  async updateProfile(dto: UserDto): Promise<void> {
    const response = await apiClient.put('/users/@me', dto);
    return response.data;
  }

  async resetPassword(newPassword: string): Promise<void> {
    const response = await apiClient.put('/users/@me/reset-password', { newPassword });
    return response.data;
  }
}
