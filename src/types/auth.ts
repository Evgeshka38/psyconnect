import type { Psychologist } from '@/types/psychologist';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  name: string;
}

export interface AuthResponse {
  user: User;
}

export interface SessionResponse {
  isSessionActive: boolean;
}

export interface CurrentUserResponse extends User {
  favorites: Psychologist[];
}
