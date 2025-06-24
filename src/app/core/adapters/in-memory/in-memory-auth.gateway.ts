import { AuthGateway } from '../../ports/auth.gateway.ts';
import type { TokensDto } from '../../dtos/tokens.dto.ts';
import type { AccessTokenDto } from '../../dtos/access-token.dto.ts';
import type { CreateUserDto } from '../../dtos/create-user.dto.ts';
import type { UserDto } from '../../dtos/user.dto.ts';

export class InMemoryAuthGateway extends AuthGateway {
  constructor() {
    super();
  }

  login(_email: string, _password: string): Promise<TokensDto> {
    return Promise.resolve({
      accessToken:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImV4YW1wbGUuY29tIiwiaWF0IjoxNjg4ODg0NzI0LCJleHBpcmVkX2luIjI1MDAwMDAwMDB9.2UJ3hviA9C5Z4o0kAKQOGcAz6B_NyZQmvCjmljC7q_U',
      refreshToken:
        'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6ImV4YW1wbGUuY29tIiwiaWF0IjoxNjg4ODg0NzI0LCJleHBpcmVkX2luIjI1MDAwMDAwMDB9.2UJ3hviA9C5Z4o0kAKQOGcAz6B_NyZQmvCjmljC7q_U',
    });
  }

  refreshAccessTokens(_refreshToken: string): Promise<AccessTokenDto> {
    throw new Error('Method not implemented');
  }

  register(_createUserDto: CreateUserDto): Promise<UserDto> {
    throw new Error('Method not implemented');
  }

  logout(): Promise<void> {
    return Promise.resolve(undefined);
  }
}
