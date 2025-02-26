import type { ColocationDto } from './colocation.dto.ts';

export type UserDto = {
  id: number;
  email: string;
  firstname: string;
  lastname: string;
  avatar: string;
  colocation: ColocationDto;
};
