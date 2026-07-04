import { API_BASE_URL } from '@/lib/constants';
import { useAuthStore } from '@/store/authStore';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

class ApiClient {
  private baseURL: string;

  constructor() {
    this.baseURL = API_BASE_URL;
  }

  private getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    const authStore = useAuthStore.getState();
    return authStore.accessToken;
  }

  private getCSRFToken(): string | null {
    if (typeof window === 'undefined') return null;
    return document.cookie
      .split('; ')
      .find((row) => row.startsWith('csrftoken='))
      ?.split('=')[1] || null;
  }

  private unwrapResponse<T>(data: unknown): T {
    if (
      data &&
      typeof data === 'object' &&
      'results' in data &&
      Array.isArray((data as PaginatedResponse<T>).results)
    ) {
      return (data as PaginatedResponse<T>).results as T;
    }
    return data as T;
  }

  async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    const accessToken = this.getAccessToken();
    const csrfToken = this.getCSRFToken();

    const isFormData = options.body instanceof FormData;

    const headers: Record<string, string> = {
      ...(options.headers as Record<string, string>),
    };

    if (!isFormData) {
      headers['Content-Type'] = 'application/json';
    } else {
      delete headers['Content-Type'];
    }

    if (accessToken) {
      headers['Authorization'] = `Bearer ${accessToken}`;
    }

    if (csrfToken) {
      headers['X-CSRFTOKEN'] = csrfToken;
    }

    const response = await fetch(url, {
      ...options,
      headers,
      credentials: 'include',
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        error: 'An error occurred',
      }));
      throw new Error(error.error || error.message || 'Request failed');
    }

    if (response.status === 204) {
      return undefined as T;
    }

    const data = await response.json();
    return this.unwrapResponse<T>(data);
  }

  async get<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  async post<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async patch<T>(endpoint: string, data?: unknown): Promise<T> {
    return this.request<T>(endpoint, {
      method: 'PATCH',
      body: JSON.stringify(data),
    });
  }

  async delete<T>(endpoint: string): Promise<T> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }
}

export const apiClient = new ApiClient();
