import { createI18n } from 'vue-i18n';
import { en } from './locales/en';
import { ru } from './locales/ru';

const DEFAULT_LOCALE = (import.meta.env.VITE_DEFAULT_LOCALE as 'en' | 'ru' | undefined) ?? 'en';

type Locale = 'en' | 'ru';
export type MessageSchema = typeof ru;

const TLD_LOCALE_MAP: Record<string, Locale> = {
  ru: 'ru',
  com: 'en'
};

const detectLocale = (): Locale => {
  if (import.meta.env.SSR) {
    return DEFAULT_LOCALE;
  }
  const hostname = window.location.hostname.toLowerCase();
  const tld = hostname.split('.').pop();
  if (tld && TLD_LOCALE_MAP[tld]) {
    return TLD_LOCALE_MAP[tld];
  }
  return DEFAULT_LOCALE;
};

const locale = detectLocale();
if (typeof document !== 'undefined') {
  document.documentElement.lang = locale;
}

export const i18n = createI18n<[MessageSchema], Locale>({
  legacy: false,
  locale,
  fallbackLocale: 'en',
  messages: {
    en,
    ru
  }
});

