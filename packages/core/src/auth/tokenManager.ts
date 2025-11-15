const ACCESS_COOKIE = 'esprit_access';

export interface TokenPayload {
  accessToken: string;
  expiresIn: number;
}

export class TokenManager {
  private cachedToken: string | null = null;
  private expiry = 0;

  constructor(private readonly clock: () => number = () => Date.now()) {}

  setToken(payload: TokenPayload) {
    this.cachedToken = payload.accessToken;
    this.expiry = this.clock() + payload.expiresIn * 1000;
    this.persistInCookie(payload.accessToken, payload.expiresIn);
  }

  getToken() {
    if (this.cachedToken && this.expiry > this.clock()) {
      return this.cachedToken;
    }

    if (typeof document !== 'undefined') {
      const cookieMatch = document.cookie.match(new RegExp(`${ACCESS_COOKIE}=([^;]+)`));
      if (cookieMatch) {
        this.cachedToken = cookieMatch[1];
        return this.cachedToken;
      }
    }

    return null;
  }

  clear() {
    this.cachedToken = null;
    this.expiry = 0;
    if (typeof document !== 'undefined') {
      const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? 'Secure; ' : '';
      document.cookie = `${ACCESS_COOKIE}=; Max-Age=0; Path=/; ${secure}SameSite=Strict`;
    }
  }

  private persistInCookie(token: string, expiresIn: number) {
    const maxAge = Math.max(expiresIn - 30, 30);
    if (typeof document !== 'undefined') {
      const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? 'Secure; ' : '';
      document.cookie = `${ACCESS_COOKIE}=${token}; Max-Age=${maxAge}; Path=/; ${secure}SameSite=Strict`;
    }
  }
}
