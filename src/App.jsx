import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';
import ToastContainer from './components/ToastContainer';
import ConfirmDialog from './components/ConfirmDialog';
import EmptyState from './components/EmptyState';
import Dashboard from './pages/Dashboard';
import AllTasks from './pages/AllTasks';
import AddTask from './pages/AddTask';
import TaskDetails from './pages/TaskDetails';
import CompletedTasks from './pages/CompletedTasks';
import About from './pages/About';
import { Compass } from 'lucide-react';

function NotFound() {
  return (
    <div className="page-container">
      <EmptyState
        icon={Compass}
        eyebrow="404"
        title="Page not found"
        description="The workspace view you requested does not exist or may have moved."
        action={
          <Link to="/" className="btn btn-primary">
            Return to Overview
          </Link>
        }
      />
    </div>
  );
}

function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Navbar />
          <main className="main-workspace">
            <div className="workspace-inner">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/tasks" element={<AllTasks />} />
                <Route path="/add-task" element={<AddTask />} />
                <Route path="/tasks/:id" element={<TaskDetails />} />
                <Route path="/completed" element={<CompletedTasks />} />
                <Route path="/about" element={<About />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </main>
          <ToastContainer />
          <ConfirmDialog />
        </div>
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;
