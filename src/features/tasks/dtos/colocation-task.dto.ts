import type { ColocationTaskPriorityEnum } from '../enums/colocation-task-priority.enum.ts';
import { ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';

export type ColocationTaskDto = {
  id: number;
  status: ColocationTaskStatusEnum;
  title: string;
  description: string;
  dueDate: string;
  priority: ColocationTaskPriorityEnum;
  colocationId: number;
  assignedToId: number;
};
