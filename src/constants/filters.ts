import type { PsychologistFilters } from '@/types/filters';

import specializations from './specializations.json';
import approaches from './approaches.json';

export const DEFAULT_FILTERS: PsychologistFilters = {
  specialization: '',
  approach: '',
  price_max: null,
};

export const PRICE_OPTIONS = [
  { label: 'All', value: '' },
  { label: 'Under $50', value: '50' },
  { label: 'Under $100', value: '100' },
];

export const SPECIALIZATION_OPTIONS = [
  { label: 'All', value: '' },
  ...specializations.map((specialization) => ({
    label: specialization,
    value: specialization,
  })),
];

export const APPROACH_OPTIONS = [
  { label: 'All', value: '' },
  ...approaches.map((approach) => ({
    label: approach,
    value: approach,
  })),
];

export const PSYCHOLOGISTS_PAGE_LIMIT = 4;
