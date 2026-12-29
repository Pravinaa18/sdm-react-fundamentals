import React from 'react';

const FILTERS = [
  { id: 'all', label: 'All Tasks' },
  { id: 'active', label: 'Active Tasks' },
  { id: 'completed', label: 'Completed Tasks' },
];

/**
 * FilterTabs renders the three filter options and their live counts.
 *
 * Props:
 * - currentFilter: 'all' | 'active' | 'completed'
 * - onFilterChange: (filterId: string) => void
 * - counts: { all: number, active: number, completed: number }
 */
export default function FilterTabs({ currentFilter, onFilterChange, counts }) {
  return (
    <div className="filter-tabs" role="group" aria-label="Filter tasks by status">
      {FILTERS.map(({ id, label }) => {
        const isActive = currentFilter === id;
        return (
          <button
            key={id}
            type="button"
            className={`filter-tab ${isActive ? 'is-active' : ''}`}
            onClick={() => onFilterChange(id)}
            aria-pressed={isActive}
          >
            <span>{label}</span>
            <span className="filter-count">{counts[id] ?? 0}</span>
          </button>
        );
      })}
    </div>
  );
}
