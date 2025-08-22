import { HttpColocationGateway } from '../features/colocations/ports/http-colocation.gateway.ts';
import { UserGateway } from '../features/profile/gateways/user.gateway.ts';
import { AuthGateway } from '../features/auth/gateways/auth.gateway.ts';
import { HttpAuthGateway } from '../features/auth/adapters/http-auth.gateway.ts';
import { HttpUserGateway } from '../features/profile/adapters/http-user.gateway.ts';
import { HttpColocationTaskGateway } from '../features/tasks/adapters/http-colocation-task.gateway.ts';
import { HttpUserTaskPreferencesGateway } from '../features/tasks/adapters/http-user-task-preferences.gateway.ts';
import { ColocationGateway } from '../features/colocations/gateways/colocation.gateway.ts';
import { UserTaskPreferencesGateway } from '../features/tasks/gateways/user-task-preferences.gateway.ts';

export const authGateway = AuthGateway.getInstance(HttpAuthGateway);
export const userGateway = UserGateway.getInstance(HttpUserGateway);
export const colocationGateway = ColocationGateway.getInstance(HttpColocationGateway);
export const colocationTaskGateway =
  HttpColocationTaskGateway.getInstance(HttpColocationTaskGateway);
export const userTaskPreferenceGateway = UserTaskPreferencesGateway.getInstance(
  HttpUserTaskPreferencesGateway
);
