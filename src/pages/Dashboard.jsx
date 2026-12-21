import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import TaskList from '../components/TaskList';
import { getTasks } from '../services/taskStorage';

function Dashboard() {
  const tasks = getTasks();

  // TODO: Compute total, pending, and completed counts dynamically from stored tasks
const totalTasksCount = tasks.length;
const pendingTasksCount = tasks.filter(t => t.status === 'pending').length;
const completedTasksCount = tasks.filter(t => t.status === 'completed').length;

  // Show a basic slice of tasks on the dashboard
  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="page-container">
      <h1>Dashboard</h1>
      <p className="page-subtitle">
        Early-stage overview of your student tasks and deadlines.
      </p>

      <div className="stats-grid">
        <StatCard
          label="Total Tasks"
          value={totalTasksCount}
          helperText="TODO: Calculate dynamically"
        />
        <StatCard
          label="Pending Tasks"
          value={pendingTasksCount}
          helperText="TODO: Calculate dynamically"
        />
        <StatCard
          label="Completed Tasks"
          value={completedTasksCount}
          helperText="TODO: Calculate dynamically"
        />
      </div>

      <div className="quick-nav">
        <h2>Quick Navigation</h2>
        <div className="quick-nav-links">
          <Link to="/tasks" className="btn-basic">
            View All Tasks
          </Link>
          <Link to="/add-task" className="btn-basic">
            Add New Task
          </Link>
          <Link to="/completed" className="btn-basic">
            View Completed Tasks
          </Link>
        </div>
      </div>

      <TaskList tasks={recentTasks} title="Recent Tasks (Sample Preview)" />
    </div>
  );
}

export default Dashboard;
