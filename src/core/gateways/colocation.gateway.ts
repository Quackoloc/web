import type { CreateColocationDto } from '../dtos/create-colocation.dto.ts';
import type { ColocationDto } from '../dtos/colocation.dto.ts';
import { apiClient } from '../../config/axios.config.ts';

export class ColocationGateway {
  async create(colocation: CreateColocationDto): Promise<ColocationDto> {
    const response = await apiClient.post<ColocationDto>('/colocations', colocation);
    return response.data;
  }
}
