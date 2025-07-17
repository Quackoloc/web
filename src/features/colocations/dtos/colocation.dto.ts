import type { UserDto } from '../../profile/dtos/user.dto.ts';

export type ColocationDto = {
  id: number;
  title: string;
  address: string;
  members: UserDto[];
  backgroundImage: string;
  tasksRotationFrequency: number;
  nextRotationDate: string;
};
