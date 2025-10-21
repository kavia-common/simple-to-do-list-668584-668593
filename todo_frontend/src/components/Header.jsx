import React from 'react';

/**
 * PUBLIC_INTERFACE
 * Header displays the app title, remaining items count, and a theme toggle button.
 * Props:
 * - themeMode: 'light' | 'dark'
 * - onToggleTheme: () => void
 * - remainingCount: number
 */
export default function Header({ themeMode, onToggleTheme, remainingCount }) {
  return (
    <header className="header card" role="banner" aria-label="Application header">
      <div className="brand" aria-label="Brand">
        <div className="brand-badge" aria-hidden>✓</div>
        <div>
          <h1 className="title">Ocean Todos</h1>
          <p className="subtitle">{remainingCount} item{remainingCount === 1 ? '' : 's'} remaining</p>
        </div>
      </div>
      <div className="header-actions">
        <button
          className="btn subtle"
          onClick={onToggleTheme}
          aria-label={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} mode`}
          title={`Switch to ${themeMode === 'light' ? 'dark' : 'light'} mode`}
        >
          {themeMode === 'light' ? '🌙 Dark' : '☀️ Light'}
        </button>
      </div>
    </header>
  );
}
