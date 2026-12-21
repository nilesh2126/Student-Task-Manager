import { Link } from 'react-router-dom';
import { ArrowUpRight, Calendar, Check, RotateCcw, Trash2 } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import StatusBadge from './StatusBadge';
import CategoryBadge from './CategoryBadge';
import PriorityBadge from './PriorityBadge';
import {
  formatShortDate,
  getLocalTodayISO,
  getRelativeDueLabel,
  isTaskDueToday,
  isTaskOverdue,
} from '../utils/taskHelpers';

function TaskCard({ task, showReopenLabel = false }) {
  const { toggleStatus, removeTask, requestConfirm } = useTasks();
  const todayISO = getLocalTodayISO();
  const isCompleted = task.status === 'completed';
  const overdue = isTaskOverdue(task, todayISO);
  const dueToday = isTaskDueToday(task, todayISO);
  const relativeDue = getRelativeDueLabel(task, todayISO);

  const handleToggleStatus = () => {
    toggleStatus(task.id);
  };

  const handleDelete = () => {
    requestConfirm({
      title: 'Delete task?',
      message: `This will permanently remove "${task.title}" from your local workspace. This action cannot be undone.`,
      confirmLabel: 'Delete Task',
      tone: 'danger',
      onConfirm: () => removeTask(task.id, task.title),
    });
  };

  const rowClasses = ['task-row'];
  if (isCompleted) rowClasses.push('is-completed');
  if (overdue) rowClasses.push('is-overdue');

  return (
    <article className={rowClasses.join(' ')}>
      <button
        type="button"
        className={`task-check-btn${isCompleted ? ' is-checked' : ''}`}
        onClick={handleToggleStatus}
        aria-label={isCompleted ? `Mark "${task.title}" as pending` : `Mark "${task.title}" as completed`}
        title={isCompleted ? 'Mark as pending' : 'Mark as completed'}
      >
        {isCompleted && <Check size={13} strokeWidth={3} />}
      </button>

      <div className="task-row-body">
        <div className="task-row-top">
          <h3 className="task-title">
            <Link to={`/tasks/${task.id}`}>{task.title}</Link>
          </h3>
          <StatusBadge status={task.status} overdue={overdue} />
        </div>

        {task.description && <p className="task-description">{task.description}</p>}

        <div className="task-meta">
          <CategoryBadge category={task.category} />
          <PriorityBadge priority={task.priority} />
          <span
            className={`meta-item${overdue ? ' is-overdue' : dueToday ? ' is-today' : ''}`}
          >
            <Calendar size={13} strokeWidth={1.9} />
            {formatShortDate(task.dueDate)}
            {!isCompleted && ` · ${relativeDue}`}
          </span>
        </div>
      </div>

      <div className="task-row-actions">
        {showReopenLabel && isCompleted && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleToggleStatus}
          >
            <RotateCcw size={13} />
            Reopen
          </button>
        )}
        <Link
          to={`/tasks/${task.id}`}
          className="icon-btn"
          aria-label={`View details for ${task.title}`}
          title="View details"
        >
          <ArrowUpRight size={16} strokeWidth={1.9} />
        </Link>
        <button
          type="button"
          className="icon-btn is-danger"
          onClick={handleDelete}
          aria-label={`Delete ${task.title}`}
          title="Delete task"
        >
          <Trash2 size={15} strokeWidth={1.9} />
        </button>
      </div>
    </article>
  );
}

export default TaskCard;
