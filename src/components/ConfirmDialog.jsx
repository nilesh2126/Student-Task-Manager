import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

function ConfirmDialog() {
  const { confirmDialog, closeConfirm } = useTasks();
  const confirmButtonRef = useRef(null);

  useEffect(() => {
    if (!confirmDialog) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeConfirm();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const frameId = requestAnimationFrame(() => {
      confirmButtonRef.current?.focus();
    });

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      cancelAnimationFrame(frameId);
    };
  }, [confirmDialog, closeConfirm]);

  if (!confirmDialog) {
    return null;
  }

  const {
    title = 'Confirm action',
    message = 'Are you sure you want to continue?',
    confirmLabel = 'Confirm',
    cancelLabel = 'Cancel',
    tone = 'danger',
    onConfirm,
  } = confirmDialog;

  const handleConfirm = () => {
    if (typeof onConfirm === 'function') {
      onConfirm();
    }
    closeConfirm();
  };

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeConfirm();
        }
      }}
    >
      <div
        className="modal-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-desc"
      >
        <div className="modal-header">
          <h2 id="confirm-dialog-title" className="modal-title">
            {title}
          </h2>
          <button
            type="button"
            className="icon-btn"
            onClick={closeConfirm}
            aria-label="Close dialog"
          >
            <X size={18} />
          </button>
        </div>

        <p id="confirm-dialog-desc" className="modal-body">
          {message}
        </p>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={closeConfirm}>
            {cancelLabel}
          </button>
          <button
            ref={confirmButtonRef}
            type="button"
            className={`btn ${tone === 'danger' ? 'btn-danger-solid' : 'btn-primary'}`}
            onClick={handleConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
