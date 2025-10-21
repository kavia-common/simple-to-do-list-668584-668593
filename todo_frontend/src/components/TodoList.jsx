import React from 'react';
import TodoItem from './TodoItem';

/**
 * PUBLIC_INTERFACE
 * TodoList renders a list of todos and passes handlers to each item.
 * Props:
 * - todos: Array<{ id, text, completed, createdAt }>
 * - onToggle: (id: string) => void
 * - onDelete: (id: string) => void
 * - onEdit: (id: string, newText: string) => void
 */
export default function TodoList({ todos, onToggle, onDelete, onEdit }) {
  if (!todos.length) {
    return <p className="muted" role="status">No todos to show.</p>;
  }

  return (
    <ul className="todo-list" role="list" aria-live="polite">
      {todos.map(todo => (
        <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
          <TodoItem
            todo={todo}
            onToggle={() => onToggle(todo.id)}
            onDelete={() => onDelete(todo.id)}
            onEdit={(text) => onEdit(todo.id, text)}
          />
        </li>
      ))}
    </ul>
  );
}
