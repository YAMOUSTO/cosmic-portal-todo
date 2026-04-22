export const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed'
};

function TaskFilter({ currentFilter, onFilterChange, taskCounts }) {
  return (
    <div className="cosmic-filter">
      <button
        className={`filter-btn ${currentFilter === FILTERS.ALL ? 'active' : ''}`}
        onClick={() => onFilterChange(FILTERS.ALL)}
      >
        All
      </button>
      <button
        className={`filter-btn ${currentFilter === FILTERS.ACTIVE ? 'active' : ''}`}
        onClick={() => onFilterChange(FILTERS.ACTIVE)}
      >
        Active
      </button>
      <button
        className={`filter-btn ${currentFilter === FILTERS.COMPLETED ? 'active' : ''}`}
        onClick={() => onFilterChange(FILTERS.COMPLETED)}
      >
        Completed
      </button>
    </div>
  );
}

export default TaskFilter;