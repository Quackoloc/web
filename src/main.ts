import { createApp } from 'vue';
import './style.css';
import App from './app/App.vue';
import { pinia } from './config/pinia.config.ts';
import { router } from './config/router.config.ts';
import { i18n } from './config/i18n.config.ts';
import { useAuthStore } from './app/core/stores/auth.store.ts';
import {
  getAuthTokenFromCookies,
  saveAuthTokensInCookies,
  shouldReloadToken,
} from './app/core/utils/auth.utils.ts';
import { authGateway } from './config/gateways.config.ts';
import ui from '@nuxt/ui/vue-plugin';
import { useColocationStore } from './app/core/stores/colocation.store.ts';

async function bootstrap() {
  const app = createApp(App);

  app.use(pinia);
  app.use(i18n);

  const authStore = useAuthStore();
  const colocationStore = useColocationStore();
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

  // if (authStore.connectedUser) {
  //   const colocations = await colocationGateway.get();
  //   colocationStore.setColocations([colocations]);
  // }

  // init router after loading identity to be sure to have the connected user before loading routes
  app.use(router);
  app.use(ui);

  app.mount('#app');
}

void bootstrap();
