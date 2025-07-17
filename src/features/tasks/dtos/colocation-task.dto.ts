import type { ColocationTaskPriorityEnum } from '../enums/colocation-task-priority.enum.ts';
import { ColocationTaskStatusEnum } from '../enums/colocation-task-status.enum.ts';
import type { Nullable } from '../../../types/nullable.type.ts';

export type ColocationTaskDto = {
  id: number;
  status: ColocationTaskStatusEnum;
  title: string;
  description: string;
  dueDate: Nullable<string>;
  priority: ColocationTaskPriorityEnum;
  colocationId: number;
  assignedToId: number;
  isRecurrent: boolean;
};
