'use client';

import { useState } from 'react';

import Container from '@/components/Container/Container';

import PsychologistsPageTitle from '@/components/PsychologistsPageTitle/PsychologistsPageTitle';
import FilterBar from '@/components/FilterBar/FilterBar';
import PsychologistsList from '@/components/PsychologistsList/PsychologistsList';

import { DEFAULT_FILTERS } from '@/constants/filters';

import type { PsychologistFilters } from '@/types/filters';

import styles from './page.module.css';

export default function PsychologistsPage() {
  const [filters, setFilters] = useState<PsychologistFilters>({
    ...DEFAULT_FILTERS,
  });

  const handleClearFilters = () => {
    setFilters({ ...DEFAULT_FILTERS });
  };

  return (
    <section className={styles.page}>
      <Container>
        <PsychologistsPageTitle />

        <FilterBar filters={filters} onChange={setFilters} />

        <PsychologistsList filters={filters} onClearFilters={handleClearFilters} />
      </Container>
    </section>
  );
}
