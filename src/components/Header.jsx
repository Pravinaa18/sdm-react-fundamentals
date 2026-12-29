import React from 'react';

/**
 * Header displays the brand identity, a short description,
 * the current date and the total number of tasks.
 *
 * Props:
 * - totalTasks: number of tasks currently stored
 * - completedTasks: number of completed tasks
 */
export default function Header({ totalTasks, completedTasks }) {
  const today = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(new Date());

  return (
    <header className="app-header">
      <div className="header-brand">
        <div className="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M5.5 12.5 10 17l8.5-9.5"
              stroke="currentColor"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <div className="brand-copy">
          <div className="brand-title-row">
            <h1 className="brand-title">TaskFlow</h1>
            <span className="brand-tag">React Fundamentals</span>
          </div>
          <p className="brand-description">
            A calm, focused workspace to capture ideas, track progress, and get
            things done.
          </p>
        </div>
      </div>

      <div className="header-meta">
        <span className="header-date">{today}</span>
        <div className="header-badge" aria-label={`${totalTasks} total tasks, ${completedTasks} completed`}>
          <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <rect x="3" y="3.5" width="14" height="13" rx="3" stroke="currentColor" strokeWidth="1.6" />
            <path d="M6.5 8h7M6.5 11.5h4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span className="header-badge-count">{totalTasks}</span>
          <span className="header-badge-label">
            {totalTasks === 1 ? 'Task' : 'Tasks'}
          </span>
        </div>
      </div>
    </header>
  );
}
