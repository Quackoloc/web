import { createI18n } from 'vue-i18n';
import * as i18nFr from '../assets/i18n/fr.json';

export const i18n = createI18n({
  locale: 'fr',
  fallbackLocale: 'fr',
  messages: {
    fr: i18nFr,
  },
});
