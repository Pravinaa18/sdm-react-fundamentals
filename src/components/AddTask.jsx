import React, { useState } from 'react';

const MAX_LENGTH = 120;

/**
 * AddTask manages its own input state with useState and calls the
 * parent's onAdd handler when a valid task is submitted.
 *
 * Props:
 * - onAdd: (text: string) => void
 */
export default function AddTask({ onAdd }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function handleChange(event) {
    setText(event.target.value);
    if (error) setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const trimmed = text.trim();

    if (!trimmed) {
      setError('Please type a task before adding it.');
      return;
    }

    onAdd(trimmed);
    setText('');
    setError('');
  }

  return (
    <section className="card add-task-card" aria-labelledby="add-task-heading">
      <div className="card-heading">
        <span className="card-eyebrow">New entry</span>
        <h2 id="add-task-heading" className="card-title">
          What needs to get done?
        </h2>
      </div>

      <form className="add-task-form" onSubmit={handleSubmit} noValidate>
        <div className={`input-shell ${error ? 'has-error' : ''}`}>
          <svg className="input-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
              d="M10 4v12M4 10h12"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="text"
            className="task-input"
            value={text}
            onChange={handleChange}
            placeholder="e.g. Finish React practice"
            aria-label="New task title"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'task-input-error' : 'task-input-hint'}
            maxLength={MAX_LENGTH}
            autoComplete="off"
          />
          <button type="submit" className="btn btn-primary add-submit">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M10 4.5v11M4.5 10h11"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span>Add Task</span>
          </button>
        </div>

        <div className="input-footer">
          {error ? (
            <p id="task-input-error" className="input-error" role="alert">
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M8 4.8v3.6M8 11.2h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              {error}
            </p>
          ) : (
            <p id="task-input-hint" className="input-hint">
              Tip: press <kbd>Enter</kbd> to add a task quickly
            </p>
          )}
          {text.length > 0 && (
            <span className="char-count">
              {text.length}/{MAX_LENGTH}
            </span>
          )}
        </div>
      </form>
    </section>
  );
}
