import type { ColocationDto } from '../dtos/colocation.dto.ts';
import type { CreateColocationDto } from '../dtos/create-colocation.dto.ts';
import type { invitationCodeDto } from '../dtos/invitation-code.dto.ts';

export abstract class ColocationGateway {
  private static instance: ColocationGateway;

  protected constructor() {}

  static getInstance(portClass: new () => ColocationGateway): ColocationGateway {
    if (!ColocationGateway.instance) {
      ColocationGateway.instance = new portClass();
    }
    return ColocationGateway.instance;
  }

  abstract get(): Promise<ColocationDto[]>;

  abstract create(colocation: CreateColocationDto): Promise<ColocationDto>;

  abstract join(code: string): Promise<void>;

  abstract generateInvitationCode(
    colocationId: number,
    dateString: string
  ): Promise<invitationCodeDto>;
}
