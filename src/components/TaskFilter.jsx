import './TaskFilter.css';

const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed'
};

function TaskFilter({ currentFilter, onFilterChange, taskCounts }) {
  return (
    <div className="task-filter">
      <span className="task-count">{taskCounts.active} tasks left</span>
      <div className="filter-buttons">
        <button
          className={currentFilter === FILTERS.ALL ? 'active' : ''}
          onClick={() => onFilterChange(FILTERS.ALL)}
        >
          All
        </button>
        <button
          className={currentFilter === FILTERS.ACTIVE ? 'active' : ''}
          onClick={() => onFilterChange(FILTERS.ACTIVE)}
        >
          Active
        </button>
        <button
          className={currentFilter === FILTERS.COMPLETED ? 'active' : ''}
          onClick={() => onFilterChange(FILTERS.COMPLETED)}
        >
          Completed
        </button>
      </div>
    </div>
  );
}

export default TaskFilter;
export { FILTERS };