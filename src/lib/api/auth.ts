import { api } from './api';

import type {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  SessionResponse,
  CurrentUserResponse,
} from '@/types/auth';

export async function registerUser(credentials: RegisterCredentials): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/register', credentials);

  return data;
}

export async function loginUser(credentials: LoginCredentials): Promise<AuthResponse> {
  const { data } = await api.post<AuthResponse>('/auth/login', credentials);

  return data;
}

export async function logoutUser(): Promise<void> {
  await api.post('/auth/logout');
}

export async function checkSession(signal?: AbortSignal): Promise<SessionResponse> {
  const { data } = await api.get<SessionResponse>('/auth/session', { signal });

  return data;
}

export async function getCurrentUser(signal?: AbortSignal): Promise<CurrentUserResponse> {
  const { data } = await api.get<CurrentUserResponse>('/users/current', { signal });

  return data;
}
