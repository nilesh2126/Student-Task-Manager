import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  CheckSquare,
  Info,
  LayoutGrid,
  ListTodo,
  Moon,
  Plus,
  Sun,
} from 'lucide-react';
import { useTasks } from '../context/TaskContext';

const THEME_STORAGE_KEY = 'nexus_theme';

function getInitialTheme() {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage errors
  }
  return 'light';
}

function Navbar() {
  const { tasks } = useTasks();
  const [theme, setTheme] = useState(getInitialTheme);

  const totalCount = tasks.length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const navItems = [
    { to: '/', label: 'Overview', icon: LayoutGrid, end: true },
    { to: '/tasks', label: 'All Tasks', icon: ListTodo, badge: totalCount > 0 ? totalCount : null },
    { to: '/completed', label: 'Completed', icon: CheckSquare, badge: completedCount > 0 ? completedCount : null },
    { to: '/about', label: 'About', icon: Info },
  ];

  const isDark = theme === 'dark';

  return (
    <>
      <aside className="nav-rail" aria-label="Primary navigation">
        <div className="rail-top">
          <Link to="/" className="brand-mark" aria-label="NEXUS Home">
            <span className="brand-glyph" aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="brand-text">NEXUS</span>
          </Link>

          <span className="rail-caption">Academic Workspace</span>

          <nav className="rail-nav">
            {navItems.map(({ to, label, icon: Icon, end, badge }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `rail-link${isActive ? ' is-active' : ''}`
                }
              >
                <span className="rail-link-main">
                  <Icon size={17} strokeWidth={1.8} />
                  <span>{label}</span>
                </span>
                {badge !== null && badge !== undefined && (
                  <span className="rail-badge">{badge}</span>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="rail-footer">
          <button
            type="button"
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Switch to light B&W theme' : 'Switch to dark B&W theme'}
          >
            <span className="theme-toggle-left">
              {isDark ? <Sun size={15} strokeWidth={1.9} /> : <Moon size={15} strokeWidth={1.9} />}
              <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>
            </span>
            <span className={`theme-pill${isDark ? ' is-dark' : ''}`} aria-hidden="true">
              <span />
            </span>
          </button>

          <div className="rail-storage-note">
            <span className="storage-dot" aria-hidden="true" />
            <span>Saved locally in browser</span>
          </div>
        </div>
      </aside>

      <header className="mobile-header">
        <Link to="/" className="brand-mark" aria-label="NEXUS Home">
          <span className="brand-glyph" aria-hidden="true">
            <span />
            <span />
          </span>
          <span className="brand-text">NEXUS</span>
        </Link>
        <div className="mobile-header-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            title={isDark ? 'Light Mode' : 'Dark Mode'}
          >
            {isDark ? <Sun size={17} strokeWidth={1.9} /> : <Moon size={17} strokeWidth={1.9} />}
          </button>
          <Link to="/add-task" className="btn btn-primary btn-sm mobile-quick-add">
            <Plus size={15} strokeWidth={2.2} />
            <span>New Task</span>
          </Link>
        </div>
      </header>

      <nav className="mobile-nav mobile-nav-4" aria-label="Mobile navigation">
        {navItems.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `mobile-nav-link${isActive ? ' is-active' : ''}`
            }
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{label === 'All Tasks' ? 'Tasks' : label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Navbar;
