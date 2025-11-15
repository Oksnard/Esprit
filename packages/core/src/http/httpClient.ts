import { ApiError, type HttpClientConfig, type HttpMethod } from '../types';

type Interceptor<T> = (value: T) => Promise<T> | T;

export class HttpClient {
  private readonly config: HttpClientConfig;
  private requestInterceptors: Interceptor<RequestInit>[] = [];
  private responseInterceptors: Interceptor<Response>[] = [];
  private fetcher: typeof fetch;

  constructor(config: HttpClientConfig) {
    this.config = config;
    this.fetcher = config.fetcher ?? fetch;
  }

  useRequest(interceptor: Interceptor<RequestInit>) {
    this.requestInterceptors.push(interceptor);
  }

  useResponse(interceptor: Interceptor<Response>) {
    this.responseInterceptors.push(interceptor);
  }

  async request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.config.baseUrl}${path}`;
    const token = await this.config.getAccessToken();

    let finalOptions: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...(options.headers || {})
      }
    };

    for (const interceptor of this.requestInterceptors) {
      finalOptions = await interceptor(finalOptions);
    }

    let response = await this.fetcher(url, finalOptions);

    if (response.status === 401 && this.config.refreshToken) {
      const refreshed = await this.config.refreshToken();
      if (refreshed) {
        finalOptions.headers = {
          ...finalOptions.headers,
          Authorization: `Bearer ${refreshed}`
        };
        response = await this.fetcher(url, finalOptions);
      } else if (this.config.onUnauthorized) {
        await this.config.onUnauthorized();
      }
    }

    for (const interceptor of this.responseInterceptors) {
      response = await interceptor(response);
    }

    if (!response.ok) {
      throw new ApiError({
        status: response.status,
        message: (await response.text()) || response.statusText
      });
    }

    if (response.status === 204) {
      return undefined as T;
    }

    return (await response.json()) as T;
  }

  get<T>(path: string, options?: RequestInit) {
    return this.request<T>(path, { ...options, method: 'GET' satisfies HttpMethod });
  }

  post<T>(path: string, body?: unknown, options?: RequestInit) {
    return this.request<T>(path, {
      ...options,
      method: 'POST' satisfies HttpMethod,
      body: body ? JSON.stringify(body) : undefined
    });
  }
}
