import React from 'react';

/**
 * TaskStats presents live statistics derived from the tasks state.
 *
 * Props:
 * - stats: { total: number, completed: number, pending: number }
 */
export default function TaskStats({ stats }) {
  const { total, completed, pending } = stats;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  const message =
    total === 0
      ? 'Add a task to start tracking your progress.'
      : progress === 100
        ? 'Everything is done — brilliant work!'
        : progress >= 50
          ? 'You are more than halfway there. Keep going!'
          : 'Every small step counts. You’ve got this!';

  return (
    <section className="card stats-card" aria-labelledby="stats-heading">
      <div className="card-heading">
        <span className="card-eyebrow">Overview</span>
        <h2 id="stats-heading" className="card-title">Task statistics</h2>
      </div>

      <div className="stats-grid">
        <div className="stat-tile stat-total">
          <div className="stat-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <rect x="3" y="3.5" width="14" height="13" rx="3" stroke="currentColor" strokeWidth="1.6" />
              <path d="M6.5 8h7M6.5 11.5h4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>
          <div>
            <span className="stat-value">{total}</span>
            <span className="stat-label">Total Tasks</span>
          </div>
        </div>

        <div className="stat-tile stat-completed">
          <div className="stat-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path d="M6.8 10.2 9 12.4l4.4-4.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <span className="stat-value">{completed}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        <div className="stat-tile stat-pending">
          <div className="stat-icon" aria-hidden="true">
            <svg viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" />
              <path d="M10 6.3V10l2.5 1.6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div>
            <span className="stat-value">{pending}</span>
            <span className="stat-label">Pending</span>
          </div>
        </div>
      </div>

      <div className="progress-block">
        <div className="progress-heading">
          <span>Completion progress</span>
          <strong>{progress}%</strong>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Completion progress"
        >
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
        <p className="progress-message">{message}</p>
      </div>
    </section>
  );
}
