import React, { useMemo, useState } from 'react';
import './index.css';
import './App.css';
import Header from './components/Header';
import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import { useLocalStorage } from './hooks/useLocalStorage';
import { OCEAN_THEME } from './theme';

/**
 * PUBLIC_INTERFACE
 * App is the main entry for the Todo application.
 * It renders a centered single-column layout with controls to add, view,
 * filter, edit, delete and complete todos. Todos are persisted in localStorage.
 */
function App() {
  // Persist todos in localStorage
  const [todos, setTodos] = useLocalStorage('todos', []);
  const [filter, setFilter] = useState('all'); // all | active | completed
  const [themeMode, setThemeMode] = useLocalStorage('theme', 'light'); // light | dark

  // Derived filtered todos
  const filteredTodos = useMemo(() => {
    if (filter === 'active') return todos.filter(t => !t.completed);
    if (filter === 'completed') return todos.filter(t => t.completed);
    return todos;
  }, [todos, filter]);

  const remainingCount = useMemo(
    () => todos.filter(t => !t.completed).length,
    [todos]
  );

  // PUBLIC_INTERFACE
  const addTodo = (text) => {
    /** Add a new todo with a generated id and timestamps */
    const id = cryptoRandomId();
    const createdAt = Date.now();
    const newTodo = { id, text, completed: false, createdAt };
    setTodos(prev => [newTodo, ...prev]);
  };

  // PUBLIC_INTERFACE
  const toggleTodo = (id) => {
    /** Toggle completion state of a todo by id */
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  // PUBLIC_INTERFACE
  const deleteTodo = (id) => {
    /** Delete a todo by id */
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  // PUBLIC_INTERFACE
  const editTodo = (id, newText) => {
    /** Update the text of a todo by id */
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t));
  };

  // PUBLIC_INTERFACE
  const clearCompleted = () => {
    /** Remove all completed todos */
    setTodos(prev => prev.filter(t => !t.completed));
  };

  // PUBLIC_INTERFACE
  const setFilterMode = (mode) => {
    /** Set the list filter: all | active | completed */
    setFilter(mode);
  };

  // PUBLIC_INTERFACE
  const toggleTheme = () => {
    /** Toggle between light and dark theme modes */
    setThemeMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  // Apply CSS variables to document root
  React.useEffect(() => {
    const root = document.documentElement;
    const palette = OCEAN_THEME[themeMode] || OCEAN_THEME.light;
    Object.entries(palette).forEach(([k, v]) => {
      root.style.setProperty(`--${k}`, v);
    });
    root.setAttribute('data-theme', themeMode);
  }, [themeMode]);

  return (
    <div className="app-root">
      <div className="bg-gradient" />
      <main className="container">
        <Header
          themeMode={themeMode}
          onToggleTheme={toggleTheme}
          remainingCount={remainingCount}
        />
        <section aria-labelledby="add-todo-heading" className="card section">
          <h2 id="add-todo-heading" className="sr-only">Add a new todo</h2>
          <TodoInput onAdd={addTodo} />
        </section>

        <section aria-labelledby="todos-heading" className="card section">
          <div className="list-header">
            <h2 id="todos-heading" className="section-title">Todos</h2>
            <div className="filters" role="group" aria-label="Filter todos">
              <button
                className={`chip ${filter === 'all' ? 'chip-active' : ''}`}
                onClick={() => setFilterMode('all')}
              >
                All
              </button>
              <button
                className={`chip ${filter === 'active' ? 'chip-active' : ''}`}
                onClick={() => setFilterMode('active')}
              >
                Active
              </button>
              <button
                className={`chip ${filter === 'completed' ? 'chip-active' : ''}`}
                onClick={() => setFilterMode('completed')}
              >
                Completed
              </button>
            </div>
          </div>

          <TodoList
            todos={filteredTodos}
            onToggle={toggleTodo}
            onDelete={deleteTodo}
            onEdit={editTodo}
          />

          <div className="list-footer">
            <span className="muted">{remainingCount} items left</span>
            <button
              className="btn subtle danger"
              onClick={clearCompleted}
              aria-label="Clear all completed todos"
            >
              Clear Completed
            </button>
          </div>
        </section>
      </main>
      <footer className="footer muted" role="contentinfo">
        Ocean Professional Todo • LocalStorage • No backend
      </footer>
    </div>
  );
}

function cryptoRandomId() {
  // Use Web Crypto if available for better uniqueness; fallback to timestamp+random
  if (window.crypto && window.crypto.randomUUID) {
    return window.crypto.randomUUID();
  }
  return `id_${Math.random().toString(36).slice(2)}_${Date.now()}`;
}

export default App;
