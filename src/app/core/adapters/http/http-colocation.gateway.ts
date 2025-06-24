import type { CreateColocationDto } from '../../dtos/create-colocation.dto.ts';
import type { ColocationDto } from '../../dtos/colocation.dto.ts';
import { apiClient } from '../../../../config/axios.config.ts';
import { ColocationGateway } from '../../ports/colocation.gateway.ts';

export class HttpColocationGateway extends ColocationGateway {
  constructor() {
    super();
  }

  async get(): Promise<ColocationDto[]> {
    const response = await apiClient.get<ColocationDto[]>('/colocations/@me');
    return response.data;
  }

  async create(colocation: CreateColocationDto): Promise<ColocationDto> {
    const response = await apiClient.post<ColocationDto>('/colocations', colocation);
    return response.data;
  }

  async join(code: string): Promise<void> {
    const response = await apiClient.post('/colocations/join', { invitationCode: code });
    return response.data;
  }
}
