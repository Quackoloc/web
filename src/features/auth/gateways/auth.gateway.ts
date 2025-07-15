import type { TokensDto } from '../dtos/tokens.dto.ts';
import type { CreateUserDto } from '../dtos/create-user.dto.ts';
import type { UserDto } from '../../profile/dtos/user.dto.ts';
import type { AccessTokenDto } from '../dtos/access-token.dto.ts';

export abstract class AuthGateway {
  private static instance: AuthGateway;

  protected constructor() {}

  static getInstance(portClass: new () => AuthGateway): AuthGateway {
    if (!AuthGateway.instance) {
      AuthGateway.instance = new portClass();
    }
    return AuthGateway.instance;
  }

  abstract login(email: string, password: string): Promise<TokensDto>;

  abstract logout(): Promise<void>;

  abstract register(createUserDto: CreateUserDto): Promise<UserDto>;

  abstract refreshAccessTokens(refreshToken: string): Promise<AccessTokenDto>;
}
