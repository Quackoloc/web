import { apiClient } from '../../config/axios.config.ts';
import type { UserDto } from '../dtos/user.dto.ts';

export class UserGateway {
  private static instance: UserGateway;

  private constructor() {}

  static getInstance(): UserGateway {
    if (!UserGateway.instance) {
      UserGateway.instance = new UserGateway();
    }
    return UserGateway.instance;
  }

  async reloadIdentity(): Promise<UserDto> {
    const response = await apiClient.get<UserDto>('/users/me');
    return response.data;
  }
}
