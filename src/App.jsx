import React, { useEffect, useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import AddTask from './components/AddTask.jsx';
import FilterTabs from './components/FilterTabs.jsx';
import TaskList from './components/TaskList.jsx';
import TaskStats from './components/TaskStats.jsx';

const STORAGE_KEY = 'taskflow.react.todo.tasks';

/** Safely read and validate previously saved tasks from LocalStorage. */
function loadTasks() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter((item) => item && typeof item.id === 'string' && typeof item.text === 'string')
      .map((item) => ({
        id: item.id,
        text: item.text,
        completed: Boolean(item.completed),
        createdAt: item.createdAt || new Date().toISOString(),
      }));
  } catch (error) {
    console.warn('Could not load tasks from LocalStorage:', error);
    return [];
  }
}

function createTaskId() {
  return (
    globalThis.crypto?.randomUUID?.() ??
    `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  );
}

export default function App() {
  // Lazy initializer loads saved tasks once when the component mounts.
  const [tasks, setTasks] = useState(loadTasks);
  const [filter, setFilter] = useState('all');

  // Keep LocalStorage in sync whenever the tasks state changes.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.warn('Could not save tasks to LocalStorage:', error);
    }
  }, [tasks]);

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length;
    return {
      total: tasks.length,
      completed,
      pending: tasks.length - completed,
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.completed);
    if (filter === 'completed') return tasks.filter((task) => task.completed);
    return tasks;
  }, [tasks, filter]);

  function addTask(text) {
    const newTask = {
      id: createTaskId(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    // Newest tasks appear first.
    setTasks((current) => [newTask, ...current]);
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  }

  function editTask(id, newText) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, text: newText } : task
      )
    );
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id));
  }

  function clearCompleted() {
    setTasks((current) => current.filter((task) => !task.completed));
  }

  return (
    <div className="app-shell">
      <Header totalTasks={stats.total} completedTasks={stats.completed} />

      <main className="dashboard-grid">
        <div className="main-column">
          <AddTask onAdd={addTask} />

          <section className="card tasks-panel" aria-labelledby="tasks-heading">
            <div className="tasks-panel-header">
              <div>
                <span className="card-eyebrow">Workspace</span>
                <h2 id="tasks-heading" className="card-title">Your tasks</h2>
              </div>
              <span className="tasks-summary">
                Showing <strong>{filteredTasks.length}</strong> of{' '}
                <strong>{stats.total}</strong>
              </span>
            </div>

            <FilterTabs
              currentFilter={filter}
              onFilterChange={setFilter}
              counts={{
                all: stats.total,
                active: stats.pending,
                completed: stats.completed,
              }}
            />

            <TaskList
              tasks={filteredTasks}
              filter={filter}
              onToggle={toggleTask}
              onEdit={editTask}
              onDelete={deleteTask}
              onClearCompleted={clearCompleted}
              completedCount={stats.completed}
            />
          </section>
        </div>

        <aside className="sidebar" aria-label="Task insights">
          <TaskStats stats={stats} />

          <section className="card tip-card" aria-labelledby="tip-heading">
            <div className="tip-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none">
                <path
                  d="M10 2.5a5.5 5.5 0 0 0-3.2 9.98c.55.4.95 1.02 1.05 1.72l.1.8h4.1l.1-.8c.1-.7.5-1.32 1.05-1.72A5.5 5.5 0 0 0 10 2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinejoin="round"
                />
                <path d="M8 17h4M8.6 15.5h2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
            <h3 id="tip-heading" className="tip-title">Saved automatically</h3>
            <p className="tip-text">
              Your tasks live in this browser’s LocalStorage. Add, edit, or
              complete something and refresh — everything stays right where you
              left it.
            </p>
            <div className="tip-shortcuts">
              <span><kbd>Enter</kbd> Add task</span>
              <span><kbd>Esc</kbd> Cancel edit</span>
            </div>
          </section>
        </aside>
      </main>

      <footer className="app-footer">
        <span>TaskFlow</span>
        <span className="footer-dot" aria-hidden="true">•</span>
        <span>Built with React, Vite &amp; Hooks — SDM Technology Internship</span>
      </footer>
    </div>
  );
}
