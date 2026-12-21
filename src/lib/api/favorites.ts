import { api } from './api';

import type { Psychologist } from '@/types/psychologist';

export async function getFavorites(signal?: AbortSignal): Promise<Psychologist[]> {
  const { data } = await api.get<Psychologist[]>('/favorites', { signal });

  return data;
}

export async function addFavorite(id: string): Promise<string[]> {
  const { data } = await api.post<string[]>(`/favorites/${encodeURIComponent(id)}`);

  return data;
}

export async function removeFavorite(id: string): Promise<string[]> {
  const { data } = await api.delete<string[]>(`/favorites/${encodeURIComponent(id)}`);

  return data;
}
