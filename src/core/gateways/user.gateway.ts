import { apiClient } from '../../config/axios.config.ts';
import type { UserDto } from '../dtos/user.dto.ts';

export class UserGateway {
  async reloadIdentity(): Promise<UserDto> {
    const response = await apiClient.get<UserDto>('/users/me');
    return response.data;
  }
}
