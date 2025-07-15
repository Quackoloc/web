import type { ColocationTaskPriorityEnum } from '../enums/colocation-task-priority.enum.ts';

export type CreateColocationTaskDto = {
  title: string;
  description: string;
  dueDate: Date;
  priority: ColocationTaskPriorityEnum;
  assignToId: number;
};
