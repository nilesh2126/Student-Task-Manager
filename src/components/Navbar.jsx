import { Link, NavLink } from 'react-router-dom';
import {
  CheckSquare,
  Info,
  LayoutGrid,
  ListTodo,
  Plus,
} from 'lucide-react';
import { useTasks } from '../context/TaskContext';

function Navbar() {
  const { tasks } = useTasks();
  const pendingCount = tasks.filter((t) => t.status === 'pending').length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  const navItems = [
    { to: '/', label: 'Overview', icon: LayoutGrid, end: true },
    { to: '/tasks', label: 'All Tasks', icon: ListTodo, badge: pendingCount > 0 ? pendingCount : null },
    { to: '/add-task', label: 'Add Task', icon: Plus },
    { to: '/completed', label: 'Completed', icon: CheckSquare, badge: completedCount > 0 ? completedCount : null },
    { to: '/about', label: 'About', icon: Info },
  ];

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
        <Link to="/add-task" className="btn btn-accent btn-sm mobile-quick-add">
          <Plus size={15} strokeWidth={2.2} />
          <span>New</span>
        </Link>
      </header>

      <nav className="mobile-nav" aria-label="Mobile navigation">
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
            <span>{label === 'All Tasks' ? 'Tasks' : label === 'Add Task' ? 'Add' : label}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Navbar;
