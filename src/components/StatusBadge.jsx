import { AlertCircle, CheckCircle2, Clock } from 'lucide-react';

function StatusBadge({ status, overdue = false, dueToday = false, hidePending = false }) {
  if (status === 'completed') {
    return (
      <span className="status-badge status-completed">
        <CheckCircle2 size={12} strokeWidth={2.2} />
        Completed
      </span>
    );
  }

  if (overdue) {
    return (
      <span className="status-badge status-overdue">
        <AlertCircle size={12} strokeWidth={2.2} />
        Overdue
      </span>
    );
  }

  if (dueToday) {
    return (
      <span className="status-badge status-due-today">
        <Clock size={12} strokeWidth={2.2} />
        Due Today
      </span>
    );
  }

  if (hidePending) {
    return null;
  }

  return (
    <span className="status-badge status-pending">
      <Clock size={12} strokeWidth={2.1} />
      Pending
    </span>
  );
}

export default StatusBadge;
