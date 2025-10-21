import React, { useEffect, useRef, useState } from 'react';

/**
 * PUBLIC_INTERFACE
 * TodoItem renders a single todo with toggle, edit, and delete capabilities.
 * Props:
 * - todo: { id, text, completed, createdAt }
 * - onToggle: () => void
 * - onDelete: () => void
 * - onEdit: (newText: string) => void
 */
export default function TodoItem({ todo, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const editRef = useRef(null);

  useEffect(() => {
    if (editing) {
      // focus the input when editing starts
      const t = setTimeout(() => editRef.current?.focus(), 0);
      return () => clearTimeout(t);
    }
  }, [editing]);

  useEffect(() => {
    // keep draft in sync with todo update from parent
    setDraft(todo.text);
  }, [todo.text]);

  const save = () => {
    const next = draft.trim();
    if (!next) {
      // If cleared, treat as delete for convenience
      onDelete();
      setEditing(false);
      return;
    }
    if (next !== todo.text) {
      onEdit(next);
    }
    setEditing(false);
  };

  const cancel = () => {
    setDraft(todo.text);
    setEditing(false);
  };

  const onEditKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      save();
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      cancel();
    }
  };

  return (
    <>
      <button
        className={`checkbox ${todo.completed ? 'checked' : ''}`}
        aria-pressed={todo.completed}
        aria-label={todo.completed ? 'Mark as active' : 'Mark as completed'}
        onClick={onToggle}
        title={todo.completed ? 'Mark as active' : 'Mark as completed'}
      >
        {todo.completed ? '✓' : ''}
      </button>

      <div className="todo-text">
        {!editing ? (
          <span aria-label={`Todo: ${todo.text}`}>{todo.text}</span>
        ) : (
          <input
            ref={editRef}
            className="edit-input"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onEditKeyDown}
            aria-label="Edit todo text"
          />
        )}
      </div>

      <div className="item-actions" role="group" aria-label="Todo actions">
        {!editing ? (
          <>
            <button
              className="icon-btn"
              onClick={() => setEditing(true)}
              aria-label="Edit todo"
              title="Edit"
            >
              ✏️
            </button>
            <button
              className="icon-btn danger"
              onClick={onDelete}
              aria-label="Delete todo"
              title="Delete"
            >
              🗑️
            </button>
          </>
        ) : (
          <div className="edit-actions">
            <button
              className="icon-btn success"
              onClick={save}
              aria-label="Save todo"
              title="Save"
            >
              💾
            </button>
            <button
              className="icon-btn"
              onClick={cancel}
              aria-label="Cancel edit"
              title="Cancel"
            >
              ✖️
            </button>
          </div>
        )}
      </div>
    </>
  );
}
