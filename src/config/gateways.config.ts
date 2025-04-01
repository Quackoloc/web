import { HttpColocationGateway } from '../app/core/adapter/http/http-colocation.gateway.ts';
import { UserGateway } from '../app/core/port/user.gateway.ts';
import { AuthGateway } from '../app/core/port/auth.gateway.ts';
import { InMemoryAuthGateway } from '../app/core/adapter/in-memory/in-memory-auth.gateway.ts';
import { InMemoryUserGateway } from '../app/core/adapter/in-memory/in-memory-user.gateway.ts';

export const authGateway = AuthGateway.getInstance(InMemoryAuthGateway);
export const userGateway = UserGateway.getInstance(InMemoryUserGateway);
export const colocationGateway = HttpColocationGateway.getInstance(HttpColocationGateway);
