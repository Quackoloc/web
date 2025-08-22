import type { UserTaskPreferenceDto } from '../dtos/user-task-preference.dto.ts';

export abstract class UserTaskPreferencesGateway {
  private static instance: UserTaskPreferencesGateway;

  protected constructor() {}

  static getInstance(portClass: new () => UserTaskPreferencesGateway): UserTaskPreferencesGateway {
    if (!UserTaskPreferencesGateway.instance) {
      UserTaskPreferencesGateway.instance = new portClass();
    }
    return UserTaskPreferencesGateway.instance;
  }

  abstract changeUserTaskPreferencesUseCase(
    colocationId: number,
    taskId: number,
    userId: number,
    isOptedIn: boolean
  ): Promise<UserTaskPreferenceDto>;
}
