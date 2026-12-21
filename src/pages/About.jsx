import { Link } from 'react-router-dom';
import { ArrowRight, Plus } from 'lucide-react';
import { useTasks } from '../context/TaskContext';

const FEATURES = [
  {
    title: 'Centralized Overview',
    description: 'Dynamic counts, completion percentage, overdue alerts, and upcoming deadlines on one screen.',
  },
  {
    title: 'Combined Search & Filtering',
    description: 'Filter instantly by search text, category, priority, status, and due date or priority sorting.',
  },
  {
    title: 'Priority Classification',
    description: 'Assign High, Medium, or Low priority to every task and surface urgent work immediately.',
  },
  {
    title: 'Validated Creation & Editing',
    description: 'Shared task form with inline validation, character counters, and instant LocalStorage syncing.',
  },
  {
    title: 'Custom Confirmations & Toasts',
    description: 'Accessible confirmation dialogs for deletions and crisp feedback notifications without browser alerts.',
  },
];

const STACK = [
  { name: 'React 18', role: 'Component architecture & hooks' },
  { name: 'Vite 6', role: 'Fast dev server & bundling' },
  { name: 'JavaScript (ES Modules)', role: 'Application & storage logic' },
  { name: 'React Router 6', role: 'Client-side routing across 6 views' },
  { name: 'Lucide React', role: 'Minimal line iconography' },
  { name: 'Browser LocalStorage', role: 'Zero-backend client persistence' },
  { name: 'Custom CSS Design System', role: 'Editorial layout & responsiveness' },
];

function About() {
  const { tasks } = useTasks();

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="page-header-copy">
          <div className="eyebrow">Documentation</div>
          <h1 className="page-title">About NEXUS</h1>
          <p className="page-subtitle">
            An editorial academic productivity workspace built for clarity, focus, and reliable local persistence.
          </p>
        </div>

        <div className="page-header-actions">
          <Link to="/add-task" className="btn btn-primary">
            <Plus size={15} />
            Create Task
          </Link>
        </div>
      </header>

      <div className="about-grid">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <section className="about-lead-card">
            <span className="insights-eyebrow">What NEXUS is</span>
            <h2>One calm place for every deadline across your semester.</h2>
            <p>
              NEXUS helps students manage assignments, examinations, group projects, learning goals,
              and personal responsibilities without juggling scattered notes, chats, and spreadsheets.
              Everything lives directly in your browser—no accounts, no backend, and no distractions.
            </p>
          </section>

          <article className="about-article">
            <div className="about-block">
              <h3>Why it was built</h3>
              <p>
                Academic workloads are rarely linear. Coursework, exams, and team projects overlap,
                and missed deadlines usually happen because information is fragmented. NEXUS was
                crafted to turn a standard student task tracker into a cohesive, focused workspace
                with strong visual hierarchy and dependable state synchronization.
              </p>
            </div>

            <div className="about-block">
              <h3>Core functionality</h3>
              <div className="feature-rows">
                {FEATURES.map((feature) => (
                  <div key={feature.title} className="feature-item">
                    <strong>{feature.title}</strong>
                    <span>{feature.description}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-block">
              <h3>How to use it effectively</h3>
              <p>
                Start each week on the Overview page to inspect overdue items and your upcoming queue.
                Use Add Task to capture deliverables with clear titles, categories, and reference notes.
                Jump to All Tasks when planning sessions—combine search, category pills, and due-date
                sorting to narrow down your next focus block. Check off items as you finish to keep your
                Completed archive and progress metrics accurate.
              </p>
            </div>
          </article>
        </div>

        <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <section className="aside-panel">
            <h2 className="aside-panel-title">Technology Stack</h2>
            <div className="stack-list">
              {STACK.map((item) => (
                <div key={item.name} className="stack-row">
                  <span className="stack-row-name">{item.name}</span>
                  <span className="stack-row-role">{item.role}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="aside-panel">
            <h2 className="aside-panel-title">Workspace Snapshot</h2>
            <p style={{ margin: 0, fontSize: '13.5px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
              Your browser currently holds <strong>{tasks.length}</strong>{' '}
              {tasks.length === 1 ? 'task' : 'tasks'} under the local storage key{' '}
              <code
                style={{
                  fontSize: '12px',
                  background: 'var(--bg)',
                  padding: '2px 5px',
                  border: '1px solid var(--border)',
                }}
              >
                student_task_manager_tasks
              </code>
              . Data persists across refreshes and resets cleanly only if browser storage is cleared.
            </p>
            <Link to="/tasks" className="text-link">
              Open All Tasks <ArrowRight size={14} />
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}

export default About;
