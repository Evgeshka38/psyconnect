'use client';

import { IconAdjustmentsHorizontal } from '@tabler/icons-react';

import FilterDropdown from '@/components/FilterDropdown/FilterDropdown';

import {
  DEFAULT_FILTERS,
  PRICE_OPTIONS,
  SPECIALIZATION_OPTIONS,
  APPROACH_OPTIONS,
} from '@/constants/filters';

import type { PsychologistFilters } from '@/types/filters';

import styles from './FilterBar.module.css';

interface FilterBarProps {
  filters: PsychologistFilters;
  onChange: (filters: PsychologistFilters) => void;
}

export default function FilterBar({ filters, onChange }: FilterBarProps) {
  const hasActiveFilters =
    filters.specialization !== '' || filters.approach !== '' || filters.price_max !== null;

  return (
    <section className={styles.filterBar} aria-label="Psychologist filters">
      <div className={styles.heading}>
        <IconAdjustmentsHorizontal size={24} stroke={1.5} aria-hidden="true" />

        <h2 className={styles.title}>Filters</h2>
      </div>

      <div className={styles.filters}>
        <FilterDropdown
          label="Specialization"
          value={filters.specialization}
          options={SPECIALIZATION_OPTIONS}
          onChange={(value) =>
            onChange({
              ...filters,
              specialization: value,
            })
          }
        />

        <FilterDropdown
          label="Therapeutic Approach"
          value={filters.approach}
          options={APPROACH_OPTIONS}
          onChange={(value) =>
            onChange({
              ...filters,
              approach: value,
            })
          }
        />

        <FilterDropdown
          label="Price per Session"
          value={filters.price_max?.toString() ?? ''}
          options={PRICE_OPTIONS}
          onChange={(value) =>
            onChange({
              ...filters,
              price_max: value === '' ? null : Number(value),
            })
          }
        />
      </div>

      <div className={styles.actions}>
        {hasActiveFilters && (
          <button
            type="button"
            className={styles.clearButton}
            onClick={() => onChange({ ...DEFAULT_FILTERS })}
          >
            Clear Filters
          </button>
        )}
      </div>
    </section>
  );
}
