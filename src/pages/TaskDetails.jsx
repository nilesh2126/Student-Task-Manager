import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Edit3,
  FileQuestion,
  Flag,
  RotateCcw,
  Tag,
  Trash2,
} from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import TaskForm from '../components/TaskForm';
import StatusBadge from '../components/StatusBadge';
import CategoryBadge from '../components/CategoryBadge';
import PriorityBadge from '../components/PriorityBadge';
import EmptyState from '../components/EmptyState';
import {
  formatShortDate,
  getLocalTodayISO,
  getRelativeDueLabel,
  isTaskDueToday,
  isTaskOverdue,
} from '../utils/taskHelpers';

function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getTask, editTask, removeTask, toggleStatus, requestConfirm } = useTasks();
  const [isEditing, setIsEditing] = useState(false);

  const task = getTask(id);

  if (!task) {
    return (
      <div className="page-container">
        <div className="back-nav-row">
          <Link to="/tasks" className="text-link">
            <ArrowLeft size={15} />
            Back to All Tasks
          </Link>
        </div>

        <EmptyState
          icon={FileQuestion}
          eyebrow="Not Found"
          title="Task not found"
          description={`We could not locate a task with ID "${id}". It may have been deleted or the link may be incorrect.`}
          action={
            <>
              <Link to="/tasks" className="btn btn-primary">
                Browse All Tasks
              </Link>
              <Link to="/" className="btn btn-secondary">
                Go to Overview
              </Link>
            </>
          }
        />
      </div>
    );
  }

  const todayISO = getLocalTodayISO();
  const isCompleted = task.status === 'completed';
  const overdue = isTaskOverdue(task, todayISO);
  const dueToday = isTaskDueToday(task, todayISO);
  const relativeDue = getRelativeDueLabel(task, todayISO);

  const handleToggleStatus = () => {
    toggleStatus(task.id);
  };

  const handleSaveEdit = (updates) => {
    const updated = editTask(task.id, updates);
    if (updated) {
      setIsEditing(false);
    }
  };

  const handleDelete = () => {
    requestConfirm({
      title: 'Delete this task?',
      message: `Are you sure you want to permanently delete "${task.title}"? This will remove it from your workspace and cannot be undone.`,
      confirmLabel: 'Delete Task',
      tone: 'danger',
      onConfirm: () => {
        const removed = removeTask(task.id, task.title);
        if (removed) {
          navigate('/tasks');
        }
      },
    });
  };

  return (
    <div className="page-container">
      <div className="back-nav-row">
        <Link to="/tasks" className="text-link">
          <ArrowLeft size={15} />
          Back to All Tasks
        </Link>
        <span className="eyebrow" style={{ marginBottom: 0 }}>
          ID · {task.id}
        </span>
      </div>

      <div className="details-layout">
        <div className="details-main">
          {isEditing ? (
            <>
              <div>
                <div className="eyebrow">Editing Task</div>
                <h1 className="details-title">Update details</h1>
              </div>
              <TaskForm
                key={task.id}
                initialValues={task}
                submitLabel="Save Changes"
                onSubmit={handleSaveEdit}
                onCancel={() => setIsEditing(false)}
                cancelLabel="Cancel Editing"
              />
            </>
          ) : (
            <>
              <div className="details-badges">
                <StatusBadge status={task.status} overdue={overdue} dueToday={dueToday} />
                <CategoryBadge category={task.category} />
                <PriorityBadge priority={task.priority} />
              </div>

              <h1 className={`details-title${isCompleted ? ' is-completed' : ''}`}>
                {task.title}
              </h1>

              <div className="details-section">
                <span className="details-section-label">Description</span>
                <p className="details-prose">
                  {task.description || 'No description has been added for this task yet.'}
                </p>
              </div>

              <div className="details-section">
                <span className="details-section-label">Notes</span>
                <div className={`details-notes-box${task.notes ? '' : ' is-empty'}`}>
                  {task.notes || 'No notes or references provided.'}
                </div>
              </div>
            </>
          )}
        </div>

        <aside className="details-aside" aria-label="Task metadata and actions">
          <div className="meta-panel">
            <div className="meta-list">
              <div className="meta-entry">
                <span className="meta-entry-label">Due Date</span>
                <span className="meta-entry-value">
                  <Calendar size={15} />
                  {formatShortDate(task.dueDate)}
                </span>
                <span className={`meta-entry-sub${overdue ? ' is-overdue' : ''}`}>
                  {relativeDue}
                </span>
              </div>

              <div className="meta-entry">
                <span className="meta-entry-label">Category</span>
                <span className="meta-entry-value">
                  <Tag size={15} />
                  {task.category}
                </span>
              </div>

              <div className="meta-entry">
                <span className="meta-entry-label">Priority</span>
                <span className="meta-entry-value">
                  <Flag size={15} />
                  {task.priority || 'Medium'}
                </span>
              </div>

              <div className="meta-entry">
                <span className="meta-entry-label">Status</span>
                <span className="meta-entry-value" style={{ textTransform: 'capitalize' }}>
                  {task.status}
                </span>
              </div>
            </div>

            <div className="action-stack">
              <button
                type="button"
                className="btn btn-accent"
                onClick={handleToggleStatus}
              >
                {isCompleted ? (
                  <>
                    <RotateCcw size={15} />
                    Mark Pending
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={15} />
                    Mark Completed
                  </>
                )}
              </button>

              <button
                type="button"
                className="btn btn-inverse-outline"
                onClick={() => setIsEditing((prev) => !prev)}
              >
                <Edit3 size={15} />
                {isEditing ? 'Cancel Editing' : 'Edit Task'}
              </button>
            </div>
          </div>

          <div className="aside-panel">
            <h2 className="aside-panel-title">Manage Record</h2>
            <p
              style={{
                margin: 0,
                fontSize: '13px',
                color: 'var(--text-muted)',
                lineHeight: 1.5,
              }}
            >
              Changes sync immediately to browser LocalStorage across all views.
            </p>
            <button
              type="button"
              className="btn btn-danger"
              onClick={handleDelete}
              style={{ width: '100%' }}
            >
              <Trash2 size={15} />
              Delete Task
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default TaskDetails;
