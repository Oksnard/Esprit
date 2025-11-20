import { computed } from 'vue';
import { tokenManager } from '@login/app/providers/api';
import { appConfig } from '../app/config';

export interface AuthCheckResult {
  authenticated: boolean;
  isGuest?: boolean;
  oneTimeCode?: string;
}

export const useAuthCheck = () => {
  const params = () => new URLSearchParams(window.location.search);
  const codeParam = appConfig.oneTimeCodeParam ?? 'one_time_code';

  const check = (): AuthCheckResult => {
    const urlParams = params();
    const guestMode = urlParams.get('guest') === '1';
    
    if (guestMode) {
      console.log('Вы вошли как гость');
      return { authenticated: false, isGuest: true };
    }

    const oneTimeCode = urlParams.get(codeParam);
    if (oneTimeCode) {
      return { authenticated: false, oneTimeCode };
    }

    const existingToken = tokenManager.getToken();
    if (existingToken) {
      console.log('JWT найден');
      return { authenticated: true };
    }

    return { authenticated: false };
  };

  return {
    check,
    isAuthenticated: computed(() => check().authenticated),
    isGuest: computed(() => check().isGuest === true),
    hasOneTimeCode: computed(() => !!check().oneTimeCode)
  };
};

