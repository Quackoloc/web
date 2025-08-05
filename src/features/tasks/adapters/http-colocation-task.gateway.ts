import { ColocationTaskGateway } from '../gateways/colocation-task.gateway.ts';
import type { ColocationTaskDto } from '../dtos/colocation-task.dto.ts';
import { apiClient } from '../../../config/axios.config.ts';
import type { CreateColocationTaskDto } from '../dtos/create-colocation-task.dto.ts';
import type { UpdateColocationTaskDto } from '../dtos/update-colocation-task.dto.ts';
import { type ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';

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

  async updateStatus(
    colocationId: number,
    taskId: number,
    status: ColocationTaskStatusEnum
  ): Promise<void> {
    await apiClient.put<ColocationTaskDto>(`/colocations/${colocationId}/tasks/${taskId}/status`, {
      status,
    });
  }

  async delete(colocationId: number, taskId: number): Promise<void> {
    await apiClient.delete<void>(`/colocations/${colocationId}/tasks/${taskId}`);
  }
}
