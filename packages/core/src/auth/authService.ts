import { HttpClient } from '../http/httpClient';
import { TokenManager } from './tokenManager';
import { z } from 'zod';

const AuthResponseSchema = z.object({
  accessToken: z.string(),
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
    const response = await this.client.post('/auth/refresh');
    const parsed = AuthResponseSchema.parse(response);
    this.tokenManager.setToken(parsed);
    return parsed.accessToken;
  }

  async logout() {
    await this.client.post('/auth/logout');
    this.tokenManager.clear();
  }

  getToken() {
    return this.tokenManager.getToken();
  }
}
