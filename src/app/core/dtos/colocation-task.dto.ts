import type { ColocationTaskPriorityEnum } from '../enums/colocation-task-priority.enum.ts';

export type ColocationTaskDto = {
  id: number;
  completed: boolean;
  title: string;
  description: string;
  dueDate: Date;
  priority: ColocationTaskPriorityEnum;
  colocationId: number;
  assignedToId: number;
};
