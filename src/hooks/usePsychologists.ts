'use client';

import { useInfiniteQuery } from '@tanstack/react-query';

import { getPsychologists } from '@/lib/api/psychologists';
import { PSYCHOLOGISTS_PAGE_LIMIT } from '@/constants/filters';

import type { PsychologistFilters } from '@/types/filters';

export function usePsychologists(filters: PsychologistFilters) {
  return useInfiniteQuery({
    queryKey: ['psychologists', filters],

    queryFn: ({ pageParam, signal }) =>
      getPsychologists({
        page: pageParam,
        filters,
        signal,
      }),

    initialPageParam: 1,

    getNextPageParam: (lastPage, allPages, lastPageParam) => {
      const loadedCount = allPages.reduce((count, page) => count + page.items.length, 0);

      if (typeof lastPage.total === 'number' && loadedCount >= lastPage.total) {
        return undefined;
      }

      if (lastPage.items.length < PSYCHOLOGISTS_PAGE_LIMIT) {
        return undefined;
      }

      return lastPageParam + 1;
    },
  });
}
