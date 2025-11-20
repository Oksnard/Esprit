import { computed, ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useAuthRedirect } from './useAuthRedirect';
import { appConfig } from '../app/config';

type LoginChannel = 'site' | 'game';

const resolveChannel = (raw: string | null): LoginChannel => (raw === 'game' ? 'game' : 'site');

const getCurrentLanguage = (): 'en' | 'ru' => {
  if (typeof window === 'undefined') return 'ru';
  const hostname = window.location.hostname.toLowerCase();
  const tld = hostname.split('.').pop();
  return tld === 'com' ? 'en' : 'ru';
};

const params = () => new URLSearchParams(window.location.search);

export const useOneTimeCode = () => {
  const store = useAuthStore();
  const redirect = useAuthRedirect();
  const search = params();
  const channel = ref<LoginChannel>(resolveChannel(search.get('channel')));
  const codeParam = appConfig.oneTimeCodeParam ?? 'one_time_code';

  const status = computed(() => store.status);
  const error = computed(() => store.error);
  const isPending = computed(() => status.value === 'pending');

  const startAuth = () => {
    const url = new URL(`${appConfig.authBaseUrl}${appConfig.authUrl}`);
    
    url.searchParams.set('consumer', appConfig.authConsumer);
    url.searchParams.set('next', window.location.origin);
    
    if (appConfig.authTheme) {
      url.searchParams.set('theme', appConfig.authTheme);
    }
    
    const currentLang = getCurrentLanguage();
    const locale = currentLang === 'en' ? appConfig.authLocaleEn : appConfig.authLocale;
    if (locale) {
      url.searchParams.set('locale', locale);
    }
    
    const mobileCode = search.get(appConfig.mobileCodeParam);
    if (mobileCode) {
      url.searchParams.set(appConfig.mobileCodeParam, encodeURIComponent(mobileCode));
    }
    
    const redirectParam = search.get('redirect');
    if (redirectParam) {
      url.searchParams.set('redirect', redirectParam);
    }
    
    window.location.href = url.toString();
  };

  const exchangeIfPresent = async () => {
    const code = search.get(codeParam);
    if (!code) {
      return false;
    }
    
    try {
      await store.exchangeCode(code, channel.value);
      
      const newUrl = new URL(window.location.href);
      newUrl.searchParams.delete(codeParam);
      newUrl.searchParams.delete('next');
      history.replaceState({}, '', newUrl.pathname + newUrl.search);
      
      redirect.go();
      return true;
    } catch (error) {
      console.error('Exchange one time code error:', error);
      return false;
    }
  };

  const clearError = () => store.clearError();

  return {
    status,
    error,
    isPending,
    startAuth,
    exchangeIfPresent,
    clearError,
    channel
  };
};

