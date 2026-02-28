import { api } from './api-client';
import type { AuthResponse, LoginDto, RegisterDto } from '@qrmenu/shared-types';

export function getAccessToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('accessToken');
}

export function getRefreshToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('refreshToken');
}

export function setTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('refreshToken', refreshToken);
}

export function clearTokens() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
}

export async function login(dto: LoginDto): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>('/auth/login', dto);
  setTokens(response.accessToken, response.refreshToken);
  return response;
}

export async function register(dto: RegisterDto): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>('/auth/register', dto);
  setTokens(response.accessToken, response.refreshToken);
  return response;
}

export async function logout(): Promise<void> {
  const refreshToken = getRefreshToken();
  if (refreshToken) {
    await api.post('/auth/logout', { refreshToken }).catch(() => {});
  }
  clearTokens();
}

export async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return null;

  try {
    const response = await api.post<{ accessToken: string; refreshToken: string }>(
      '/auth/refresh',
      { refreshToken },
    );
    setTokens(response.accessToken, response.refreshToken);
    return response.accessToken;
  } catch {
    clearTokens();
    return null;
  }
}
