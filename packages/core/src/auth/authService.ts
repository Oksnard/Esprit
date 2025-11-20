import { HttpClient } from '../http/httpClient';
import { TokenManager } from './tokenManager';
import { z } from 'zod';

const AuthResponseSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string().optional(),
  expiresIn: z.number().min(60)
});

const CodeExchangeSchema = z.object({
  accessToken: z.string(),
  refreshToken: z.string().optional(),
  expiresIn: z.number().min(60)
});

export class AuthService {
  constructor(private readonly client: HttpClient, private readonly tokenManager: TokenManager) {}

  async login(payload: { email: string; password: string }) {
    const response = await this.client.post('/auth/login', payload);
    const parsed = AuthResponseSchema.parse(response);
    this.tokenManager.setToken(parsed);
    return parsed;
  }

  async refresh() {
    const refreshToken = this.tokenManager.getRefreshToken();
    if (!refreshToken) {
      throw new Error('No refresh token available');
    }

    const response = await this.client.post<{
      access_token: string;
      refresh_token?: string;
      expires_in: number;
    }>('/refresh', undefined, {
      headers: {
        Authorization: `Bearer ${refreshToken}`
      }
    });
    
    const transformed = {
      accessToken: response.access_token,
      refreshToken: response.refresh_token,
      expiresIn: response.expires_in
    };
    
    const parsed = AuthResponseSchema.parse(transformed);
    this.tokenManager.setToken(parsed);
    return parsed.accessToken;
  }

  async exchangeCode(payload: { code: string; channel?: string }) {
    const response = await this.client.post<{
      access_token: string;
      refresh_token?: string;
      expires_in: number;
    }>('/exchange/onetime_code', { one_time_code: payload.code });
    
    const transformed = {
      accessToken: response.access_token,
      refreshToken: response.refresh_token,
      expiresIn: response.expires_in
    };
    
    const parsed = CodeExchangeSchema.parse(transformed);
    
    this.tokenManager.setToken(parsed);
    return parsed;
  }

  async logout() {
    await this.client.post('/auth/logout');
    this.tokenManager.clear();
  }

  getToken() {
    return this.tokenManager.getToken();
  }
}
