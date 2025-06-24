import { apiClient } from '../../../../config/axios.config.ts';
import type { UserDto } from '../../dtos/user.dto.ts';
import { UserGateway } from '../../ports/user.gateway.ts';

export class HttpUserGateway extends UserGateway {
  constructor() {
    super();
  }

  async reloadIdentity(): Promise<UserDto> {
    const response = await apiClient.get<UserDto>('/users/@me');
    return response.data;
  }
}
