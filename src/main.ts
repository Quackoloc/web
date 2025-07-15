import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import { pinia } from './config/pinia.config.ts';
import { router } from './config/router.config.ts';
import { i18n } from './config/i18n.config.ts';
import { useAuthStore } from './features/auth/stores/auth.store.ts';

async function bootstrap() {
  const app = createApp(App);

  app.use(pinia);
  app.use(i18n);

  const authStore = useAuthStore();

  await authStore.reloadIdentity();

  if (authStore.connectedUser) {
    void router.push('/colocations');
  }

  // init router after loading identity to be sure to have the connected user before loading routes
  app.use(router);

  app.mount('#app');
}

void bootstrap();
