import { AuthGateway } from '../core/gateways/auth.gateway.ts';
import { UserGateway } from '../core/gateways/user.gateway.ts';
import { ColocationGateway } from '../core/gateways/colocation.gateway.ts';

export const authGateway = AuthGateway.getInstance();
export const userGateway = UserGateway.getInstance();
export const colocationGateway = ColocationGateway.getInstance();
