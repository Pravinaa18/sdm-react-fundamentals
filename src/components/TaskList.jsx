import React from 'react';
import TaskItem from './TaskItem.jsx';

const EMPTY_STATES = {
  all: {
    title: 'A fresh start awaits',
    text: 'Your task list is empty. Add your first task above to begin.',
  },
  active: {
    title: 'All caught up!',
    text: 'No active tasks left. Enjoy the breathing room or add something new.',
  },
  completed: {
    title: 'Nothing checked off yet',
    text: 'Complete a task and it will appear here as a little win.',
  },
};

/**
 * TaskList renders the filtered tasks with a friendly empty state
 * and an optional "Clear completed" action.
 *
 * Props:
 * - tasks: filtered array of task objects
 * - filter: current active filter id
 * - onToggle, onEdit, onDelete: task operation handlers
 * - onClearCompleted: () => void
 * - completedCount: number of completed tasks in the full list
 */
export default function TaskList({
  tasks,
  filter,
  onToggle,
  onEdit,
  onDelete,
  onClearCompleted,
  completedCount,
}) {
  if (tasks.length === 0) {
    const empty = EMPTY_STATES[filter] ?? EMPTY_STATES.all;
    return (
      <div className="empty-state" role="status">
        <div className="empty-illustration" aria-hidden="true">
          <svg viewBox="0 0 96 96" fill="none">
            <circle cx="48" cy="48" r="42" fill="var(--accent-soft)" />
            <rect x="27" y="24" width="42" height="50" rx="8" fill="#fff" stroke="#d9ddf4" strokeWidth="2" />
            <path d="M36 38h24M36 48h18M36 58h12" stroke="#c2c8e8" strokeWidth="3" strokeLinecap="round" />
            <circle cx="66" cy="64" r="13" fill="var(--accent)" />
            <path d="M60.5 64.2 64.5 68l7-7.5" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className="empty-title">{empty.title}</h3>
        <p className="empty-text">{empty.text}</p>
      </div>
    );
  }

  return (
    <>
      {completedCount > 0 && (
        <div className="list-toolbar">
          <span className="list-toolbar-note">{tasks.length} shown</span>
          <button type="button" className="clear-completed" onClick={onClearCompleted}>
            Clear completed
          </button>
        </div>
      )}
      <ul className="task-list">
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </>
  );
}
