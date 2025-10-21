import React, { useRef, useState } from 'react';

/**
 * PUBLIC_INTERFACE
 * TodoInput renders an input field and a button to add a new todo.
 * Props:
 * - onAdd: (text: string) => void
 */
export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('');
  const inputRef = useRef(null);

  const submit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed);
    setText('');
    // return focus to the input for quick entry
    inputRef.current?.focus();
  };

  const onKeyDown = (e) => {
    if ((e.key === 'Enter' || e.keyCode === 13) && !e.shiftKey) {
      e.preventDefault();
      submit();
    }
  };

  return (
    <div className="row" role="form" aria-label="Add todo">
      <label htmlFor="new-todo" className="sr-only">Add a new todo</label>
      <input
        id="new-todo"
        ref={inputRef}
        className="input"
        type="text"
        placeholder="What needs to be done?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={onKeyDown}
        aria-describedby="new-todo-help"
      />
      <button className="btn success" onClick={submit} aria-label="Add todo">Add</button>
    </div>
  );
}
