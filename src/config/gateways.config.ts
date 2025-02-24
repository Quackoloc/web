import { AuthGateway } from '../core/gateways/auth.gateway.ts';
import { UserGateway } from '../core/gateways/user.gateway.ts';
import { ColocationGateway } from '../core/gateways/colocation.gateway.ts';

//todo: move this somewhere else
export const authGateway = new AuthGateway();
export const userGateway = new UserGateway();
export const colocationGateway = new ColocationGateway();
