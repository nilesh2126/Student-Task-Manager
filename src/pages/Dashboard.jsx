import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  CheckSquare,
  ListTodo,
  Plus,
} from 'lucide-react';
import { useTasks } from '../context/TaskContext';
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

  const stats = useMemo(() => computeTaskStats(tasks, todayISO), [tasks, todayISO]);

  const overdueTasks = useMemo(
    () => sortTasksByDueDate(tasks.filter((task) => isTaskOverdue(task, todayISO)), 'asc'),
    [tasks, todayISO]
  );

  const upcomingTasks = useMemo(() => {
    const pendingNonOverdue = tasks.filter(
      (task) => task.status === 'pending' && !isTaskOverdue(task, todayISO)
    );
    return sortTasksByDueDate(pendingNonOverdue, 'asc').slice(0, 5);
  }, [tasks, todayISO]);

  const recentTasks = useMemo(() => tasks.slice(0, 4), [tasks]);

  const maxCategoryCount = useMemo(
    () => Math.max(1, ...stats.byCategory.map((item) => item.total)),
    [stats.byCategory]
  );

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="page-header-copy">
          <div className="eyebrow">{formattedToday}</div>
          <h1 className="page-title">{greeting}.</h1>
          <p className="page-subtitle">
            {stats.pending === 0 && stats.total > 0
              ? 'Everything in your workspace is complete. Stay ahead by planning your next milestone.'
              : stats.overdue > 0
                ? `You have ${stats.overdue} overdue ${stats.overdue === 1 ? 'task' : 'tasks'} and ${stats.pending} pending overall.`
                : stats.dueToday > 0
                  ? `${stats.dueToday} ${stats.dueToday === 1 ? 'deadline is' : 'deadlines are'} due today. Keep your focus clear.`
                  : `You have ${stats.pending} active ${stats.pending === 1 ? 'task' : 'tasks'} queued across your semester.`}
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
              helperText={`${stats.completed} of ${stats.total} tasks completed`}
            />
            <StatCard
              label="Pending Tasks"
              value={stats.pending}
              helperText={
                stats.dueToday > 0
                  ? `${stats.dueToday} due today`
                  : stats.pending === 0
                    ? 'All caught up'
                    : 'Remaining to complete'
              }
            />
            <StatCard
              label="Completed Tasks"
              value={stats.completed}
              helperText={`Out of ${stats.total} total tasks`}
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
              <TaskList tasks={overdueTasks.slice(0, 3)} />
            </section>
          )}

          <section className="section-block">
            <div className="section-header">
              <h2 className="section-title">
                Upcoming Deadlines
                <span className="section-count">{upcomingTasks.length}</span>
              </h2>
              <Link to="/tasks" className="text-link">
                All tasks <ArrowRight size={14} />
              </Link>
            </div>
            <TaskList
              tasks={upcomingTasks}
              emptyState={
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
                      Add Task
                    </Link>
                  }
                />
              }
            />
          </section>

          {recentTasks.length > 0 && (
            <section className="section-block">
              <div className="section-header">
                <h2 className="section-title">Recent Entries</h2>
                <Link to="/tasks" className="text-link">
                  Browse archive <ArrowRight size={14} />
                </Link>
              </div>
              <TaskList tasks={recentTasks} />
            </section>
          )}
        </div>

        <aside className="dashboard-aside" aria-label="Productivity insights">
          <section className="insights-panel">
            <div className="insights-top">
              <div>
                <div className="insights-eyebrow">Completion Progress</div>
                <div className="insights-percent">
                  {stats.completionRate}
                  <span>%</span>
                </div>
              </div>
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

            <p className="insights-caption">
              {stats.completed} of {stats.total}{' '}
              {stats.total === 1 ? 'task' : 'tasks'} marked complete in your local workspace.
            </p>

            <div className="insights-metrics">
              <div className="insight-mini">
                <span className="insight-mini-label">High priority</span>
                <Link
                  to="/tasks?status=pending&priority=High"
                  className={`insight-mini-value${stats.highPriority > 0 ? ' is-alert' : ''}`}
                >
                  {stats.highPriority}
                </Link>
              </div>
              <div className="insight-mini">
                <span className="insight-mini-label">Overdue</span>
                <span
                  className={`insight-mini-value${stats.overdue > 0 ? ' is-alert' : ''}`}
                >
                  {stats.overdue}
                </span>
              </div>
            </div>
          </section>

          <section className="aside-panel">
            <h2 className="aside-panel-title">Workload by Category</h2>
            <div className="category-breakdown">
              {stats.byCategory.map(({ category, total, pending }) => (
                <div key={category} className="cat-row">
                  <div className="cat-row-head">
                    <Link
                      to={`/tasks?category=${encodeURIComponent(category)}`}
                      className="cat-row-name"
                    >
                      {category}
                    </Link>
                    <span className="cat-row-count">
                      {pending} open / {total}
                    </span>
                  </div>
                  <div className="cat-bar-track">
                    <div
                      className="cat-bar-fill"
                      style={{ width: `${total === 0 ? 0 : (total / maxCategoryCount) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="aside-panel">
            <h2 className="aside-panel-title">Quick Actions</h2>
            <div className="quick-actions-list">
              <Link to="/add-task" className="quick-action-row">
                <span className="quick-action-row-left">
                  <Plus size={16} />
                  Create a new task
                </span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/tasks" className="quick-action-row">
                <span className="quick-action-row-left">
                  <ListTodo size={16} />
                  View all tasks
                </span>
                <ArrowRight size={14} />
              </Link>
              <Link to="/completed" className="quick-action-row">
                <span className="quick-action-row-left">
                  <CheckSquare size={16} />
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
