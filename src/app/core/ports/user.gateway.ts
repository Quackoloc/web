import type { UserDto } from '../dtos/user.dto.ts';

export abstract class UserGateway {
  private static instance: UserGateway;

  protected constructor() {}

  static getInstance(portClass: new () => UserGateway): UserGateway {
    if (!UserGateway.instance) {
      UserGateway.instance = new portClass();
    }
    return UserGateway.instance;
  }

  abstract reloadIdentity(): Promise<UserDto>;
}
