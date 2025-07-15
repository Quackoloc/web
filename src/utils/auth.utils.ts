import { decodeJwt, fromUnix, getExpirationDate, isInFuture } from './utils.ts';
import type { TokensDto } from '../features/auth/dtos/tokens.dto.ts';
import type { Nullable } from '../types/nullable.type.ts';

export function saveAuthTokensInCookies(accessToken: string, refreshToken: string) {
  const accessTokenExpiration = getExpirationDate(decodeJwt(accessToken).exp);
  const refreshTokenExpiration = getExpirationDate(decodeJwt(refreshToken).exp);

  document.cookie = `accessToken=${accessToken}; expires=${accessTokenExpiration}; path=/`;
  document.cookie = `refreshToken=${refreshToken}; expires=${refreshTokenExpiration}; path=/`;
}

export function getAuthTokenFromCookies(): Nullable<TokensDto> {
  const accessToken = document.cookie
    .split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith('accessToken='))
    ?.split('=')[1];

  const refreshToken = document.cookie
    .split(';')
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith('refreshToken='))
    ?.split('=')[1];

  return accessToken && refreshToken ? { accessToken, refreshToken } : null;
}

export function removeAuthTokensFromCookies() {
  document.cookie = 'accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
  document.cookie = 'refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
}

export function shouldReloadToken(token: string) {
  const decoded = decodeJwt(token);
  return !isInFuture(fromUnix(decoded.exp));
}
