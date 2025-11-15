export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface HttpClientConfig {
  baseUrl: string;
  getAccessToken: () => Promise<string | null> | string | null;
  onUnauthorized?: () => Promise<void> | void;
  refreshToken?: () => Promise<string | null>;
  fetcher?: typeof fetch;
}

export interface ApiErrorPayload {
  status: number;
  message: string;
  details?: Record<string, unknown>;
}

export class ApiError extends Error {
  status: number;
  details?: Record<string, unknown>;

  constructor(payload: ApiErrorPayload) {
    super(payload.message);
    this.status = payload.status;
    this.details = payload.details;
  }
}
