import { UserTaskPreferencesGateway } from '../gateways/user-task-preferences.gateway.ts';
import type { UserTaskPreferenceDto } from '../dtos/user-task-preference.dto.ts';
import { apiClient } from '../../../config/axios.config.ts';

export class HttpUserTaskPreferencesGateway extends UserTaskPreferencesGateway {
  constructor() {
    super();
  }

  async changeUserTaskPreferencesUseCase(
    colocationId: number,
    taskId: number,
    userId: number,
    isOptedIn: boolean
  ): Promise<UserTaskPreferenceDto> {
    const response = await apiClient.put<UserTaskPreferenceDto>(
      `colocations/${colocationId}/tasks/${taskId}/preferences`,
      {
        userId,
        isOptedIn,
      }
    );

    return response.data;
  }
}
