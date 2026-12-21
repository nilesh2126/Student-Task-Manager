import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckSquare,
  Clock,
  ListTodo,
  Plus,
  Search,
  SearchX,
  X,
} from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { TASK_CATEGORIES, TASK_PRIORITIES } from '../data/sampleTasks';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import EmptyState from '../components/EmptyState';
import {
  computeTaskStats,
  formatLongDate,
  getGreeting,
  getLocalTodayISO,
  isTaskOverdue,
  sortTasksByDueDate,
} from '../utils/taskHelpers';

function Dashboard() {
  const { tasks } = useTasks();
  const todayISO = getLocalTodayISO();
  const now = new Date();
  const greeting = getGreeting(now);
  const formattedToday = formatLongDate(now);

  const [quickSearch, setQuickSearch] = useState('');
  const [quickCategory, setQuickCategory] = useState('All');
  const [quickPriority, setQuickPriority] = useState('All');

  const stats = useMemo(() => computeTaskStats(tasks, todayISO), [tasks, todayISO]);

  const overdueTasks = useMemo(
    () => sortTasksByDueDate(tasks.filter((task) => isTaskOverdue(task, todayISO)), 'asc'),
    [tasks, todayISO]
  );

  const hasQuickFilters =
    quickSearch.trim() !== '' || quickCategory !== 'All' || quickPriority !== 'All';

  const upcomingTasks = useMemo(() => {
    const query = quickSearch.trim().toLowerCase();
    const pendingNonOverdue = tasks.filter((task) => {
      if (task.status !== 'pending' || isTaskOverdue(task, todayISO)) {
        return false;
      }
      if (quickCategory !== 'All' && task.category !== quickCategory) {
        return false;
      }
      if (quickPriority !== 'All' && (task.priority || 'Medium') !== quickPriority) {
        return false;
      }
      if (query) {
        const titleMatch = task.title.toLowerCase().includes(query);
        const descMatch = (task.description || '').toLowerCase().includes(query);
        return titleMatch || descMatch;
      }
      return true;
    });
    const sorted = sortTasksByDueDate(pendingNonOverdue, 'asc');
    return hasQuickFilters ? sorted : sorted.slice(0, 5);
  }, [tasks, todayISO, quickSearch, quickCategory, quickPriority, hasQuickFilters]);

  const recentTasks = useMemo(() => tasks.slice(0, 4), [tasks]);

  const resetQuickFilters = () => {
    setQuickSearch('');
    setQuickCategory('All');
    setQuickPriority('All');
  };

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="page-header-copy">
          <div className="eyebrow">{formattedToday}</div>
          <h1 className="page-title">{greeting}.</h1>
          <p className="page-subtitle">
            {stats.pending === 0 && stats.total > 0
              ? 'Everything in your workspace is complete. Plan your next milestone when ready.'
              : stats.overdue > 0
                ? `${stats.overdue} overdue ${stats.overdue === 1 ? 'task needs' : 'tasks need'} attention and ${stats.pending} pending overall.`
                : stats.dueToday > 0
                  ? `${stats.dueToday} ${stats.dueToday === 1 ? 'deadline is' : 'deadlines are'} due today. Keep your focus clear.`
                  : `${stats.pending} active ${stats.pending === 1 ? 'task' : 'tasks'} queued across your semester.`}
          </p>
        </div>

        <div className="page-header-actions">
          <Link to="/add-task" className="btn btn-primary">
            <Plus size={16} strokeWidth={2.2} />
            New Task
          </Link>
        </div>
      </header>

      {overdueTasks.length > 0 && (
        <div className="overdue-strip" role="status">
          <span className="overdue-strip-main">
            <AlertCircle size={17} />
            <span>
              {overdueTasks.length} overdue {overdueTasks.length === 1 ? 'task requires' : 'tasks require'} attention
            </span>
          </span>
          <Link to="/tasks?status=overdue" className="text-link" style={{ color: 'inherit' }}>
            Review now <ArrowRight size={14} />
          </Link>
        </div>
      )}

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="editorial-stats">
            <StatCard
              variant="accent"
              label="Completion Percentage"
              value={`${stats.completionRate}%`}
              helperText={`${stats.completed} of ${stats.total} tasks complete`}
              to="/completed"
            />
            <StatCard
              label="Pending Tasks"
              value={stats.pending}
              helperText={
                stats.dueToday > 0
                  ? `${stats.dueToday} due today`
                  : stats.pending === 0
                    ? 'All caught up'
                    : 'Remaining to finish'
              }
              to="/tasks?status=pending"
            />
            <StatCard
              label="Completed Tasks"
              value={stats.completed}
              helperText={`Out of ${stats.total} total`}
              to="/completed"
            />
          </div>

          {overdueTasks.length > 0 && (
            <section className="section-block">
              <div className="section-header">
                <h2 className="section-title">
                  Overdue
                  <span className="section-count section-count-danger">
                    {overdueTasks.length}
                  </span>
                </h2>
                <Link to="/tasks?status=overdue" className="text-link">
                  View all <ArrowRight size={14} />
                </Link>
              </div>
              <TaskList tasks={overdueTasks.slice(0, 3)} hideRoutinePending />
            </section>
          )}

          <section className="section-block">
            <div className="section-header">
              <h2 className="section-title">
                Upcoming Deadlines
                <span className="section-count">{upcomingTasks.length}</span>
              </h2>
              <Link to="/tasks?status=pending" className="text-link">
                All pending <ArrowRight size={14} />
              </Link>
            </div>

            <div className="quick-filter-bar" aria-label="Filter upcoming deadlines">
              <div className="quick-filter-top">
                <div className="search-field">
                  <Search size={14} className="search-field-icon" aria-hidden="true" />
                  <input
                    type="search"
                    className="search-input search-input-compact"
                    value={quickSearch}
                    onChange={(e) => setQuickSearch(e.target.value)}
                    placeholder="Filter upcoming tasks..."
                    aria-label="Filter upcoming tasks by title or description"
                  />
                  {quickSearch && (
                    <button
                      type="button"
                      className="search-clear-btn"
                      onClick={() => setQuickSearch('')}
                      aria-label="Clear search"
                    >
                      <X size={14} />
                    </button>
                  )}
                </div>

                <select
                  className="control-select control-select-compact"
                  value={quickPriority}
                  onChange={(e) => setQuickPriority(e.target.value)}
                  aria-label="Filter upcoming tasks by priority"
                >
                  <option value="All">All Priorities</option>
                  {TASK_PRIORITIES.map((priority) => (
                    <option key={priority} value={priority}>
                      {priority}
                    </option>
                  ))}
                </select>
              </div>

              <div className="quick-filter-pills">
                <button
                  type="button"
                  className={`filter-pill filter-pill-sm${quickCategory === 'All' ? ' is-active' : ''}`}
                  onClick={() => setQuickCategory('All')}
                  aria-pressed={quickCategory === 'All'}
                >
                  All
                </button>
                {TASK_CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    className={`filter-pill filter-pill-sm${quickCategory === category ? ' is-active' : ''}`}
                    onClick={() => setQuickCategory(category)}
                    aria-pressed={quickCategory === category}
                  >
                    {category}
                  </button>
                ))}
                {hasQuickFilters && (
                  <button
                    type="button"
                    className="filter-reset-inline"
                    onClick={resetQuickFilters}
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>

            <TaskList
              tasks={upcomingTasks}
              hideRoutinePending
              emptyState={
                hasQuickFilters ? (
                  <EmptyState
                    icon={SearchX}
                    title="No upcoming tasks match"
                    description="Try clearing your search or selecting another category or priority."
                    action={
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={resetQuickFilters}
                      >
                        Reset Filters
                      </button>
                    }
                  />
                ) : (
                  <EmptyState
                    icon={CheckSquare}
                    title="No upcoming pending deadlines"
                    description={
                      stats.total === 0
                        ? 'Add your first assignment, exam, or project to organize your week.'
                        : 'Every upcoming task is either finished or overdue. You are clear ahead.'
                    }
                    action={
                      <Link to="/add-task" className="btn btn-primary btn-sm">
                        <Plus size={14} />
                        New Task
                      </Link>
                    }
                  />
                )
              }
            />
          </section>

          {recentTasks.length > 0 && (
            <section className="section-block">
              <div className="section-header">
                <h2 className="section-title">Recent Entries</h2>
                <Link to="/tasks" className="text-link">
                  Browse all <ArrowRight size={14} />
                </Link>
              </div>
              <TaskList tasks={recentTasks} />
            </section>
          )}
        </div>

        <aside className="dashboard-aside" aria-label="Productivity insights">
          <section className="insights-panel insights-compact">
            <div className="insights-top">
              <div>
                <div className="insights-eyebrow">Completion Progress</div>
                <div className="insights-percent">
                  {stats.completionRate}
                  <span>%</span>
                </div>
              </div>
              <span className="insights-ratio">
                {stats.completed}/{stats.total} done
              </span>
            </div>

            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={stats.completionRate}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Overall task completion rate"
            >
              <div
                className="progress-fill"
                style={{ width: `${stats.completionRate}%` }}
              />
            </div>

            <div className="insights-metrics">
              <Link
                to="/tasks?status=pending&priority=High"
                className="insight-mini is-link"
                title="View high priority pending tasks"
              >
                <span className="insight-mini-label">High priority</span>
                <span
                  className={`insight-mini-value${stats.highPriority > 0 ? ' is-alert' : ''}`}
                >
                  {stats.highPriority}
                </span>
              </Link>
              <Link
                to="/tasks?status=overdue"
                className="insight-mini is-link"
                title="View overdue tasks"
              >
                <span className="insight-mini-label">Overdue</span>
                <span
                  className={`insight-mini-value${stats.overdue > 0 ? ' is-alert' : ''}`}
                >
                  {stats.overdue}
                </span>
              </Link>
            </div>
          </section>

          <section className="aside-panel aside-compact">
            <div className="aside-panel-head">
              <h2 className="aside-panel-title">Progress by Category</h2>
              <span className="aside-panel-hint">Completed</span>
            </div>
            <div className="category-breakdown">
              {stats.byCategory.map(({ category, total, completed }) => {
                const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
                const key = category.toLowerCase();
                return (
                  <Link
                    key={category}
                    to={`/tasks?category=${encodeURIComponent(category)}`}
                    className="cat-row is-link"
                    title={`Filter ${category} tasks`}
                  >
                    <div className="cat-row-head">
                      <span className="cat-row-name">
                        <span className={`category-dot category-dot-${key}`} aria-hidden="true" />
                        {category}
                      </span>
                      <span className="cat-row-count">
                        {completed}/{total} done
                      </span>
                    </div>
                    <div className="cat-bar-track">
                      <div
                        className={`cat-bar-fill cat-bar-${key}`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>

          <section className="aside-panel aside-compact">
            <h2 className="aside-panel-title">Quick Actions</h2>
            <div className="quick-actions-list">
              <Link to="/tasks" className="quick-action-row">
                <span className="quick-action-row-left">
                  <ListTodo size={15} />
                  View all tasks
                </span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/tasks?status=pending" className="quick-action-row">
                <span className="quick-action-row-left">
                  <Clock size={15} />
                  Review pending tasks
                </span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/completed" className="quick-action-row">
                <span className="quick-action-row-left">
                  <CheckSquare size={15} />
                  View completed tasks
                </span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default Dashboard;
