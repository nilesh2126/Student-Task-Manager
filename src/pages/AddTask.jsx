import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import TaskForm from '../components/TaskForm';

function AddTask() {
  const { addTask, tasks } = useTasks();
  const navigate = useNavigate();

  const pendingCount = tasks.filter((task) => task.status === 'pending').length;

  const handleCreateTask = (formData) => {
    const created = addTask(formData);
    if (created) {
      navigate('/tasks');
    }
  };

  return (
    <div className="page-container">
      <div className="back-nav-row">
        <Link to="/tasks" className="text-link">
          <ArrowLeft size={15} />
          Back to All Tasks
        </Link>
      </div>

      <header className="page-header">
        <div className="page-header-copy">
          <div className="eyebrow">New Entry</div>
          <h1 className="page-title">Add Task</h1>
          <p className="page-subtitle">
            Capture an assignment, exam milestone, project deliverable, or personal commitment.
          </p>
        </div>
      </header>

      <div className="split-layout">
        <div className="form-surface">
          <TaskForm
            submitLabel="Create Task"
            onSubmit={handleCreateTask}
            onCancel={() => navigate('/tasks')}
            cancelLabel="Cancel"
          />
        </div>

        <aside className="guide-panel" aria-label="Task planning tips">
          <h2>Planning effectively</h2>
          <ul className="guide-list">
            <li className="guide-item">
              <span className="guide-num">1</span>
              <div>
                <strong>Lead with the deliverable</strong>
                Write titles as clear actions so they are effortless to scan before deadlines.
              </div>
            </li>
            <li className="guide-item">
              <span className="guide-num">2</span>
              <div>
                <strong>Pick an accurate category</strong>
                Consistent categorization keeps your overview workload balance meaningful.
              </div>
            </li>
            <li className="guide-item">
              <span className="guide-num">3</span>
              <div>
                <strong>Store links in notes</strong>
                Keep rubric URLs, textbook chapters, and teammate details right beside the task.
              </div>
            </li>
          </ul>

          <div
            style={{
              borderTop: '1px solid rgba(255, 255, 255, 0.14)',
              paddingTop: '16px',
              marginTop: '4px',
            }}
          >
            <div className="insights-eyebrow">Current Open Load</div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '2rem',
                fontWeight: 600,
                color: 'var(--accent)',
                marginTop: '4px',
                lineHeight: 1.1,
              }}
            >
              {pendingCount}
            </div>
            <div style={{ fontSize: '12.5px', color: 'var(--text-inverse-muted)', marginTop: '4px' }}>
              {pendingCount === 1 ? 'pending task' : 'pending tasks'} currently saved locally.
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default AddTask;
