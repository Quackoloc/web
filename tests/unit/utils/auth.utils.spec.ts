import { describe, expect, it, vi } from 'vitest';
import {
  getAuthTokenFromCookies,
  removeAuthTokensFromCookies,
  saveAuthTokensInCookies,
} from '../../../src/app/core/utils/auth.utils';

vi.mock('../utils/utils', () => ({
  decodeJwt: vi.fn(() => ({ exp: 1700000000 })),
  getExpirationDate: vi.fn((exp) => new Date(exp * 1000).toUTCString()),
  fromUnix: vi.fn((unix) => new Date(unix * 1000)),
  isInFuture: vi.fn((date) => date > new Date()),
}));

describe('authTokens utility functions', () => {
  it('should save tokens in cookies', () => {
    const accessToken = 'accessTokenMock';
    const refreshToken = 'refreshTokenMock';

    saveAuthTokensInCookies(accessToken, refreshToken);

    const cookies = document.cookie.split('; ').reduce(
      (acc, cookie) => {
        const [key, value] = cookie.split('=');
        acc[key] = value;
        return acc;
      },
      {} as Record<string, string>
    );

    expect(cookies.accessToken).toBe(accessToken);
    expect(cookies.refreshToken).toBe(refreshToken);
  });

  it('should get tokens from cookies', () => {
    document.cookie = 'accessToken=accessTokenMock; path=/;';
    document.cookie = 'refreshToken=refreshTokenMock; path=/;';

    const { accessToken, refreshToken } = getAuthTokenFromCookies();

    expect(accessToken).toBe('accessTokenMock');
    expect(refreshToken).toBe('refreshTokenMock');
  });

  it('should remove tokens from cookies', () => {
    document.cookie = 'accessToken=accessTokenMock; path=/;';
    document.cookie = 'refreshToken=refreshTokenMock; path=/;';

    removeAuthTokensFromCookies();

    const { accessToken, refreshToken } = getAuthTokenFromCookies();

    expect(accessToken).toBeUndefined();
    expect(refreshToken).toBeUndefined();
  });
});
