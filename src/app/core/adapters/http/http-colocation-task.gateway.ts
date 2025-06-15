import { ColocationTaskGateway } from '../../ports/colocation-task.gateway.ts';
import type { ColocationTaskDto } from '../../dtos/colocation-task.dto.ts';
import { apiClient } from '../../../../config/axios.config.ts';
import type { CreateColocationTaskDto } from '../../dtos/create-colocation-task.dto.ts';
import type { UpdateColocationTaskDto } from '../../dtos/update-colocation-task.dto.ts';

export class HttpColocationTaskGateway extends ColocationTaskGateway {
  constructor() {
    super();
  }

  async get(colocationId: number): Promise<ColocationTaskDto[]> {
    const response = await apiClient.get<ColocationTaskDto[]>(`colocations/${colocationId}/tasks/`);
    return response.data;
  }

  async create(
    colocationId: number,
    createColocationTaskDto: CreateColocationTaskDto
  ): Promise<ColocationTaskDto> {
    const response = await apiClient.post<ColocationTaskDto>(
      `/colocations/${colocationId}/tasks`,
      createColocationTaskDto
    );
    return response.data;
  }

  async update(
    colocationId: number,
    taskId: number,
    updateColocationTaskDto: UpdateColocationTaskDto
  ): Promise<void> {
    await apiClient.put<ColocationTaskDto>(
      `/colocations/${colocationId}/tasks/${taskId}`,
      updateColocationTaskDto
    );
  }

  async markAsDone(colocationId: number, taskId: number): Promise<void> {
    await apiClient.put<ColocationTaskDto>(`/colocations/${colocationId}/tasks/${taskId}/done`);
  }

  async markAsUndone(colocationId: number, taskId: number): Promise<void> {
    await apiClient.put<ColocationTaskDto>(`/colocations/${colocationId}/tasks/${taskId}/undone`);
  }
}
