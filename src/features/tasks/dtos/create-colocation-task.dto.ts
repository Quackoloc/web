import type { ColocationTaskPriorityEnum } from '../enums/colocation-task-priority.enum.ts';
import type { Nullable } from '../../../types/nullable.type.ts';

export type CreateColocationTaskDto = {
  title: string;
  description: string;
  dueDate: Nullable<Date>;
  priority: ColocationTaskPriorityEnum;
  assignToId: Nullable<number>;
  isRecurrent: boolean;
};
