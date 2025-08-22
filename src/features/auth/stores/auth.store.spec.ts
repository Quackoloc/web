import { createPinia, setActivePinia } from 'pinia';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useAuthStore } from './auth.store.ts';
import type { UserDto } from '../../profile/dtos/user.dto';
import type { UpdateProfileDto } from '../../profile/dtos/update-profile.dto';
import { authGateway, userGateway } from '../../../config/gateways.config';

vi.mock('../../../config/gateways.config.ts', () => ({
  authGateway: { logout: vi.fn() },
  userGateway: {
    reloadIdentity: vi.fn(),
    updateProfile: vi.fn(),
    resetPassword: vi.fn(),
  },
}));

describe('Auth Store', () => {
  let authStore: ReturnType<typeof useAuthStore>;
  const mockedAuthGateway = vi.mocked(authGateway);
  const mockedUserGateway = vi.mocked(userGateway);

  const mockUser: UserDto = {
    id: 1,
    firstname: 'John',
    lastname: 'Doe',
    email: 'john@example.com',
  } as UserDto;

  beforeEach(() => {
    setActivePinia(createPinia());
    authStore = useAuthStore();
    vi.clearAllMocks();
  });

  it('should initialize with default state', () => {
    expect(authStore.connectedUser).toBeNull();
    expect(authStore.isAuthenticated).toBe(false);
  });

  it('should set connectedUser when reloadIdentity succeeds', async () => {
    mockedUserGateway.reloadIdentity.mockResolvedValueOnce(mockUser);

    await authStore.reloadIdentity();

    expect(authStore.connectedUser).toEqual(mockUser);
    expect(authStore.isAuthenticated).toBe(true);
  });

  it('should set connectedUser to null when reloadIdentity fails', async () => {
    mockedUserGateway.reloadIdentity.mockRejectedValueOnce(new Error('fail'));

    await authStore.reloadIdentity();

    expect(authStore.connectedUser).toBeNull();
    expect(authStore.isAuthenticated).toBe(false);
  });

  it('should call updateProfile and reload identity', async () => {
    const dto: UpdateProfileDto = { firstname: 'Jane' } as UpdateProfileDto;
    mockedUserGateway.updateProfile.mockResolvedValueOnce();
    mockedUserGateway.reloadIdentity.mockResolvedValueOnce(mockUser);

    await authStore.updateProfile(dto);

    expect(mockedUserGateway.updateProfile).toHaveBeenCalledWith(dto);
    expect(mockedUserGateway.reloadIdentity).toHaveBeenCalled();
    expect(authStore.connectedUser).toEqual(mockUser);
  });

  it('should call resetPassword', async () => {
    mockedUserGateway.resetPassword.mockResolvedValueOnce();

    await authStore.resetPassword('newPass');

    expect(mockedUserGateway.resetPassword).toHaveBeenCalledWith('newPass');
  });

  it('should logout and clear connectedUser', async () => {
    authStore.connectedUser = mockUser;
    mockedAuthGateway.logout.mockResolvedValueOnce();

    await authStore.logout();

    expect(mockedAuthGateway.logout).toHaveBeenCalled();
    expect(authStore.connectedUser).toBeNull();
    expect(authStore.isAuthenticated).toBe(false);
  });
});
