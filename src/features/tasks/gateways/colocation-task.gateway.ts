import type { ColocationTaskDto } from '../dtos/colocation-task.dto.ts';
import type { CreateColocationTaskDto } from '../dtos/create-colocation-task.dto.ts';
import type { UpdateColocationTaskDto } from '../dtos/update-colocation-task.dto.ts';
import type { ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';

export abstract class ColocationTaskGateway {
  private static instance: ColocationTaskGateway;

  protected constructor() {}

  static getInstance(portClass: new () => ColocationTaskGateway): ColocationTaskGateway {
    if (!ColocationTaskGateway.instance) {
      ColocationTaskGateway.instance = new portClass();
    }
    return ColocationTaskGateway.instance;
  }

  abstract get(colocationId: number): Promise<ColocationTaskDto[]>;

  abstract create(
    colocationId: number,
    createColocationTaskDto: CreateColocationTaskDto
  ): Promise<ColocationTaskDto>;

  abstract update(
    colocationId: number,
    taskId: number,
    updateColocationTaskDto: UpdateColocationTaskDto
  ): Promise<void>;

  abstract updateStatus(
    colocationId: number,
    taskId: number,
    status: ColocationTaskStatusEnum
  ): Promise<void>;

  abstract delete(colocationId: number, taskId: number): Promise<void>;
}
