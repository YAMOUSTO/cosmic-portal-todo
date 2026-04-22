import { useState, useEffect, useRef } from 'react';
import CosmicParticles from './components/CosmicParticles';
import TaskFilter, { FILTERS } from './components/TaskFilter';
import './cosmic-styles.css';

const STORAGE_KEY = 'todo-list-tasks';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState(FILTERS.ALL);
  const [inputValue, setInputValue] = useState('');
  const inputRef = useRef(null);

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setTasks(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load tasks from localStorage');
      }
    }
  }, []);

  // Save to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const editTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ));
  };

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    if (filter === FILTERS.ACTIVE) return !task.completed;
    if (filter === FILTERS.COMPLETED) return task.completed;
    return true;
  });

  // Calculate task counts
  const activeCount = tasks.filter(task => !task.completed).length;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim()) {
      addTask(inputValue.trim());
    }
  };

  return (
    <div className="cosmic-app">
      <CosmicParticles count={120} />
      
      <div className="cosmic-container">
        <header className="cosmic-header">
          <div className="cosmic-logo">
            <h1 className="cosmic-title">Portal Tasks</h1>
          </div>
          <p className="cosmic-subtitle">Navigate Your Universe</p>
        </header>

        <main>
          <form className="cosmic-input-wrapper" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              type="text"
              className="cosmic-input"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Add a new mission..."
            />
            <button type="submit" className="cosmic-add-btn" aria-label="Add task">
              +
            </button>
          </form>

          {filteredTasks.length === 0 ? (
            <div className="empty-cosmic">
              <div className="empty-icon">✦</div>
              <p className="empty-text">
                {filter === FILTERS.ALL ? 'No missions yet. Launch your first!' :
                 filter === FILTERS.ACTIVE ? 'All missions complete!' :
                 'No completed missions'}
              </p>
            </div>
          ) : (
            <div className="cosmic-task-list">
              {filteredTasks.map((task, index) => (
                <CosmicTaskItem
                  key={task.id}
                  task={task}
                  index={index}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  onEdit={editTask}
                />
              ))}
            </div>
          )}

          <TaskFilter
            currentFilter={filter}
            onFilterChange={setFilter}
            taskCounts={{ active: activeCount }}
          />
        </main>
      </div>
    </div>
  );
}

// Individual Cosmic Task Component with animations
function CosmicTaskItem({ task, index, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.text);
  const [isDeleting, setIsDeleting] = useState(false);
  const editInputRef = useRef(null);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(task.id, editText.trim());
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(task.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  const handleDelete = () => {
    setIsDeleting(true);
    setTimeout(() => {
      onDelete(task.id);
    }, 300);
  };

  useEffect(() => {
    if (isEditing && editInputRef.current) {
      editInputRef.current.focus();
    }
  }, [isEditing]);

  if (isEditing) {
    return (
      <div className={`cosmic-task editing ${isDeleting ? 'deleting' : ''}`}>
        <div className="cosmic-checkbox">
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            disabled
          />
          <span className="checkmark"></span>
        </div>
        <input
          ref={editInputRef}
          type="text"
          className="edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className="task-actions">
          <button className="task-btn save-btn" onClick={handleSave}>Save</button>
          <button className="task-btn cancel-btn" onClick={handleCancel}>Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`cosmic-task ${task.completed ? 'completed' : ''} ${isDeleting ? 'deleting' : ''}`}
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <div className="cosmic-checkbox">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className="checkmark"></span>
      </div>
      <span className="task-text">{task.text}</span>
      <div className="task-actions">
        <button className="task-btn edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
        <button className="task-btn delete-btn" onClick={handleDelete}>Delete</button>
      </div>
    </div>
  );
}

export default App;