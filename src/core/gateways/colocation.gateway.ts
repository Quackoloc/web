import type { CreateColocationDto } from '../dtos/create-colocation.dto.ts';
import type { ColocationDto } from '../dtos/colocation.dto.ts';
import { apiClient } from '../../config/axios.config.ts';

export class ColocationGateway {
  private static instance: ColocationGateway;

  private constructor() {}

  static getInstance(): ColocationGateway {
    if (!ColocationGateway.instance) {
      ColocationGateway.instance = new ColocationGateway();
    }
    return ColocationGateway.instance;
  }

  async get(): Promise<ColocationDto> {
    const response = await apiClient.get<ColocationDto>('/colocations/me');
    return response.data;
  }

  async create(colocation: CreateColocationDto): Promise<ColocationDto> {
    const response = await apiClient.post<ColocationDto>('/colocations', colocation);
    return response.data;
  }
}
