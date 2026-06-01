import type { StatusFilter } from '@/domain/types';

interface TaskFiltersProps {
  current: StatusFilter;
  onChange: (filter: StatusFilter) => void;
  counts: Record<StatusFilter, number>;
}

const FILTERS: { value: StatusFilter; label: string }[] = [
  { value: 'todas', label: 'Todas' },
  { value: 'pendentes', label: 'Pendentes' },
  { value: 'concluidas', label: 'Concluídas' },
];

export function TaskFilters({ current, onChange, counts }: TaskFiltersProps) {
  return (
    <div className="task-filters" data-testid="task-filters">
      {FILTERS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          className={current === value ? 'task-filters__btn--active' : 'task-filters__btn'}
          onClick={() => onChange(value)}
          data-testid={`filter-${value}`}
          aria-pressed={current === value}
        >
          {label} ({counts[value]})
        </button>
      ))}
    </div>
  );
}
