import { createContext, useContext, useState, type ReactNode } from 'react';
import { YEARS, MONTHS, type Metric } from '@/data/dashboardData';

export type CancelMode = 'exclude' | 'include' | 'only';

export type Filters = {
  years: number[];
  monthStart: number; // 0-11 index
  monthEnd: number;
  buyers: string[];
  markets: string[];
  locations: string[];
  cancelMode: CancelMode;
  metric: Metric;
  tierN: number;
};

type FilterContextType = {
  filters: Filters;
  setFilters: (f: Filters) => void;
};

const defaultFilters: Filters = {
  years: [...YEARS],
  monthStart: 0,
  monthEnd: 11,
  buyers: ['All'],
  markets: ['All'],
  locations: ['All'],
  cancelMode: 'exclude',
  metric: 'value',
  tierN: 4,
};

const FilterContext = createContext<FilterContextType>({
  filters: defaultFilters,
  setFilters: () => {},
});

export function FilterProvider({ children }: { children: ReactNode }) {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  return (
    <FilterContext.Provider value={{ filters, setFilters }}>{children}</FilterContext.Provider>
  );
}

export function useFilters() {
  return useContext(FilterContext);
}

export const monthName = (i: number) => MONTHS[i] ?? '';
