import { createApp } from 'vue';
import './style.css';
import App from './App.vue';
import { pinia } from './config/pinia.config.ts';
import { i18n } from './config/i18n.config.ts';
import { router } from './config/router.config.ts';

createApp(App).use(pinia).use(i18n).use(router).mount('#app');
