import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckSquare, ListTodo } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import TaskList from '../components/TaskList';
import EmptyState from '../components/EmptyState';
import { sortTasksByDueDate } from '../utils/taskHelpers';

function CompletedTasks() {
  const { tasks } = useTasks();

  const completedTasks = useMemo(
    () =>
      sortTasksByDueDate(
        tasks.filter((task) => task.status === 'completed'),
        'desc'
      ),
    [tasks]
  );

  const completionRate =
    tasks.length === 0 ? 0 : Math.round((completedTasks.length / tasks.length) * 100);

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="page-header-copy">
          <div className="eyebrow">Archive</div>
          <h1 className="page-title">Completed Tasks</h1>
          <p className="page-subtitle">
            Review finished coursework and reopen any item if it needs another pass.
          </p>
        </div>

        <div className="page-header-actions">
          <Link to="/tasks" className="btn btn-secondary">
            <ListTodo size={15} />
            All Tasks
          </Link>
        </div>
      </header>

      {completedTasks.length > 0 && (
        <section className="completed-banner" aria-label="Completion summary">
          <div className="completed-banner-main">
            <div className="completed-big-num">{completedTasks.length}</div>
            <div className="completed-banner-copy">
              <h2>
                {completedTasks.length === 1 ? '1 task finished' : `${completedTasks.length} tasks finished`}
              </h2>
              <p>
                {completionRate}% of your {tasks.length}{' '}
                {tasks.length === 1 ? 'stored task is' : 'stored tasks are'} currently marked complete.
              </p>
            </div>
          </div>

          <Link to="/tasks?status=pending" className="btn btn-accent btn-sm">
            View Remaining
            <ArrowRight size={14} />
          </Link>
        </section>
      )}

      <TaskList
        tasks={completedTasks}
        showReopenLabel
        emptyState={
          <EmptyState
            icon={CheckSquare}
            title="No completed tasks yet"
            description="When you mark assignments, exams, or projects as done, they will appear here so you can track your momentum."
            action={
              <Link to="/tasks" className="btn btn-primary">
                Go to All Tasks
              </Link>
            }
          />
        }
      />
    </div>
  );
}

export default CompletedTasks;
