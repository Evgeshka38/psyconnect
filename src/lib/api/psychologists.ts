import { api } from './api';

import { PSYCHOLOGISTS_PAGE_LIMIT } from '@/constants/filters';

import type { PsychologistFilters } from '@/types/filters';
import type { Psychologist, PsychologistsResponse } from '@/types/psychologist';

interface GetPsychologistsParams {
  page: number;
  filters: PsychologistFilters;
  signal?: AbortSignal;
}

export async function getPsychologists({
  page,
  filters,
  signal,
}: GetPsychologistsParams): Promise<PsychologistsResponse> {
  const { data } = await api.get<PsychologistsResponse>('/psychologists', {
    signal,
    params: {
      page,
      limit: PSYCHOLOGISTS_PAGE_LIMIT,
      specialization: filters.specialization || undefined,
      approach: filters.approach || undefined,
      price_max: filters.price_max ?? undefined,
    },
  });

  return data;
}

export async function getPsychologistById(id: string, signal?: AbortSignal): Promise<Psychologist> {
  const { data } = await api.get<Psychologist>(`/psychologists/${encodeURIComponent(id)}`, {
    signal,
  });

  return data;
}
