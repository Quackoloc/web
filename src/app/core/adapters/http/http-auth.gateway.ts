import { apiClient } from '../../../../config/axios.config.ts';
import type { CreateUserDto } from '../../dtos/create-user.dto.ts';
import type { UserDto } from '../../dtos/user.dto.ts';
import type { TokensDto } from '../../dtos/tokens.dto.ts';
import type { AccessTokenDto } from '../../dtos/access-token.dto.ts';
import { AuthGateway } from '../../ports/auth.gateway.ts';

export class HttpAuthGateway extends AuthGateway {
  constructor() {
    super();
  }

  async login(email: string, password: string): Promise<TokensDto> {
    const response = await apiClient.post<TokensDto>('/auth/login', { email, password });
    return response.data;
  }

  async logout(): Promise<void> {
    await apiClient.post('/auth/logout');
  }

  async register(createUserDto: CreateUserDto): Promise<UserDto> {
    const response = await apiClient.post<UserDto>('/auth/register', createUserDto);
    return response.data;
  }

  async refreshAccessTokens(refreshToken: string): Promise<AccessTokenDto> {
    return await apiClient.post('/auth/refresh', { refreshToken });
  }
}
