import { useState, useEffect } from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import TaskFilter, { FILTERS } from './components/TaskFilter'
import './App.css'

const STORAGE_KEY = 'todo-list-tasks'

function App() {
  const [tasks, setTasks] = useState([])
  const [filter, setFilter] = useState(FILTERS.ALL)

  // Load from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      try {
        setTasks(JSON.parse(saved))
      } catch (e) {
        console.error('Failed to load tasks from localStorage')
      }
    }
  }, [])

  // Save to localStorage on every change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text,
      completed: false
    }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const editTask = (id, newText) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, text: newText } : task
    ))
  }

  // Filter tasks based on current filter
  const filteredTasks = tasks.filter(task => {
    if (filter === FILTERS.ACTIVE) return !task.completed
    if (filter === FILTERS.COMPLETED) return task.completed
    return true
  })

  // Calculate task counts
  const activeCount = tasks.filter(task => !task.completed).length

  return (
    <div className="app">
      <div className="container">
        <header>
          <h1>Todo List</h1>
        </header>
        <main>
          <TaskInput onAdd={addTask} />
          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onEdit={editTask}
          />
          <TaskFilter
            currentFilter={filter}
            onFilterChange={setFilter}
            taskCounts={{ active: activeCount }}
          />
        </main>
      </div>
    </div>
  )
}

export default App