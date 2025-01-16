import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import { pinia } from './config/pinia.config.ts';
import { i18n } from './config/i18n.config.ts';
import { router } from './config/router.config.ts';
import { AuthGateway } from './core/gateways/auth.gateway.ts';
import { UserGateway } from './core/gateways/user.gateway.ts';
import { useAuthStore } from './core/store/auth.store.ts';
import {
  getAuthTokenFromCookies,
  saveAuthTokensInCookies,
  shouldReloadToken,
} from './core/utils/auth.utils.ts';

export const authGateway = new AuthGateway();
export const userGateway = new UserGateway();

async function bootstrap() {
  const app = createApp(App);

  app.use(pinia);
  app.use(router);
  app.use(i18n);

  const authStore = useAuthStore();
  const tokens = getAuthTokenFromCookies();

  if (tokens && !shouldReloadToken(tokens.accessToken)) {
    authStore.setAccessToken(tokens.accessToken);
    authStore.setRefreshToken(tokens.refreshToken);
    saveAuthTokensInCookies(tokens.accessToken, tokens.refreshToken);
    await authStore.reloadIdentity();
  }

  if (tokens && shouldReloadToken(tokens.accessToken) && !shouldReloadToken(tokens.refreshToken)) {
    const { accessToken } = await authGateway.refreshAccessTokens(tokens.refreshToken);
    authStore.setAccessToken(accessToken);
    authStore.setRefreshToken(tokens.refreshToken);
    saveAuthTokensInCookies(tokens.accessToken, tokens.refreshToken);
    await authStore.reloadIdentity();
  }

  app.mount('#app');
}

bootstrap();
