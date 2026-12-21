import { Link } from 'react-router-dom';
import { X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

function ToastContainer() {
  const { toasts, dismissToast } = useTasks();

  if (toasts.length === 0) {
    return null;
  }

  return (
    <div className="toast-region" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast" role="status">
          <div className="toast-content">
            <span
              className={`toast-indicator${toast.type === 'neutral' ? ' is-neutral' : ''}`}
              aria-hidden="true"
            />
            <div>
              <div className="toast-title">{toast.title}</div>
              {toast.message && <div className="toast-message">{toast.message}</div>}
              {toast.actionTo && toast.actionLabel && (
                <Link
                  to={toast.actionTo}
                  className="toast-action"
                  onClick={() => dismissToast(toast.id)}
                >
                  {toast.actionLabel}
                </Link>
              )}
            </div>
          </div>
          <button
            type="button"
            className="toast-close"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default ToastContainer;
