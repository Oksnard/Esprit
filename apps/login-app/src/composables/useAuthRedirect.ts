import { appConfig } from '../app/config';

export const useAuthRedirect = () => {
  const params = new URLSearchParams(window.location.search);
  const redirectUrl = params.get('redirect') ?? appConfig.supportAppUrl;

  const go = () => {
    window.location.href = redirectUrl;
  };

  return { redirectUrl, go };
};
