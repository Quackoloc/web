import { HttpColocationGateway } from '../app/core/adapters/http/http-colocation.gateway.ts';
import { UserGateway } from '../app/core/ports/user.gateway.ts';
import { AuthGateway } from '../app/core/ports/auth.gateway.ts';
import { HttpAuthGateway } from '../app/core/adapters/http/http-auth.gateway.ts';
import { HttpUserGateway } from '../app/core/adapters/http/http-user.gateway.ts';
import { HttpColocationTaskGateway } from '../app/core/adapters/http/http-colocation-task.gateway.ts';

export const authGateway = AuthGateway.getInstance(HttpAuthGateway);
export const userGateway = UserGateway.getInstance(HttpUserGateway);
export const colocationGateway = HttpColocationGateway.getInstance(HttpColocationGateway);
export const colocationTaskGateway =
  HttpColocationTaskGateway.getInstance(HttpColocationTaskGateway);
