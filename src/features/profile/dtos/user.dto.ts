import type { ColocationDto } from '../../colocations/dtos/colocation.dto.ts';
import type { Nullable } from '../../../types/nullable.type.ts';

export type UserDto = {
  id: number;
  email: string;
  firstname: string;
  lastname: string;
  avatar: string;
  colocation: Nullable<ColocationDto>;
};
