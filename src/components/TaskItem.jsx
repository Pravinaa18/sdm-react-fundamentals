import React, { useState } from 'react';

const createdFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
});

/**
 * TaskItem represents a single task and owns only its inline-edit UI state.
 * All task data mutations are delegated to the parent via props.
 *
 * Props:
 * - task: { id, text, completed, createdAt }
 * - onToggle: (id: string) => void
 * - onEdit: (id: string, newText: string) => void
 * - onDelete: (id: string) => void
 */
export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const [editError, setEditError] = useState('');

  function startEditing() {
    setDraft(task.text);
    setEditError('');
    setIsEditing(true);
  }

  function cancelEditing() {
    setIsEditing(false);
    setEditError('');
  }

  function handleSave(event) {
    event.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) {
      setEditError('Task cannot be empty.');
      return;
    }
    onEdit(task.id, trimmed);
    setIsEditing(false);
    setEditError('');
  }

  function handleEditKeyDown(event) {
    if (event.key === 'Escape') cancelEditing();
  }

  const createdLabel = task.createdAt
    ? createdFormatter.format(new Date(task.createdAt))
    : 'Just now';

  return (
    <li className={`task-item ${task.completed ? 'is-completed' : ''}`}>
      <button
        type="button"
        role="checkbox"
        aria-checked={task.completed}
        aria-label={task.completed ? `Mark "${task.text}" as active` : `Mark "${task.text}" as completed`}
        className="task-check"
        onClick={() => onToggle(task.id)}
      >
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M3.5 8.3 6.5 11.2 12.5 4.8"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      <div className="task-body">
        {isEditing ? (
          <form className="edit-form" onSubmit={handleSave} noValidate>
            <input
              type="text"
              className={`edit-input ${editError ? 'has-error' : ''}`}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                if (editError) setEditError('');
              }}
              onKeyDown={handleEditKeyDown}
              maxLength={120}
              aria-label="Edit task title"
              autoFocus
            />
            <div className="edit-actions">
              <button type="submit" className="btn btn-save">
                Save
              </button>
              <button type="button" className="btn btn-ghost" onClick={cancelEditing}>
                Cancel
              </button>
            </div>
            {editError && <p className="edit-error" role="alert">{editError}</p>}
          </form>
        ) : (
          <>
            <p className="task-title">{task.text}</p>
            <div className="task-meta">
              <span className={`status-pill ${task.completed ? 'status-done' : 'status-active'}`}>
                <span className="status-dot" aria-hidden="true" />
                {task.completed ? 'Completed' : 'Active'}
              </span>
              <span className="meta-divider" aria-hidden="true">•</span>
              <span className="task-created">Created {createdLabel}</span>
            </div>
          </>
        )}
      </div>

      {!isEditing && (
        <div className="task-actions">
          <button
            type="button"
            className="icon-btn icon-edit"
            onClick={startEditing}
            aria-label={`Edit "${task.text}"`}
            title="Edit task"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M13.6 3.9a2 2 0 0 1 2.8 2.8l-8 8-3.6.8.8-3.6 8-8Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            className="icon-btn icon-delete"
            onClick={() => onDelete(task.id)}
            aria-label={`Delete "${task.text}"`}
            title="Delete task"
          >
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M4 5.5h12M8 5.5V4.2c0-.4.3-.7.7-.7h2.6c.4 0 .7.3.7.7v1.3M6 5.5l.7 10c0 .6.5 1 1 1h4.6c.5 0 1-.4 1-1l.7-10M8.5 8.5v5M11.5 8.5v5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      )}
    </li>
  );
}
