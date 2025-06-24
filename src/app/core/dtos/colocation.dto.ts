import type { UserDto } from './user.dto.ts';
import type { PendingMembersDto } from './pending-members.dto.ts';

export type ColocationDto = {
  id: number;
  title: string;
  address: string;
  members: UserDto[];
  backgroundImage: string;
  pendingMembers: PendingMembersDto[];
};
