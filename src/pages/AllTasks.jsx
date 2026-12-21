import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Plus, RotateCcw, Search, SearchX, X } from 'lucide-react';
import { useTasks } from '../context/TaskContext';
import { TASK_CATEGORIES, TASK_PRIORITIES } from '../data/sampleTasks';
import TaskList from '../components/TaskList';
import EmptyState from '../components/EmptyState';
import {
  getLocalTodayISO,
  isTaskOverdue,
  sortTasksByDueDate,
  sortTasksByPriority,
} from '../utils/taskHelpers';

const VALID_STATUSES = ['all', 'pending', 'completed', 'overdue'];

function AllTasks() {
  const { tasks } = useTasks();
  const [searchParams, setSearchParams] = useSearchParams();
  const todayISO = getLocalTodayISO();

  const rawCategory = searchParams.get('category');
  const rawStatus = searchParams.get('status');
  const rawPriority = searchParams.get('priority');

  const selectedCategory =
    rawCategory && TASK_CATEGORIES.includes(rawCategory) ? rawCategory : 'All';
  const selectedStatus =
    rawStatus && VALID_STATUSES.includes(rawStatus) ? rawStatus : 'all';
  const selectedPriority =
    rawPriority && TASK_PRIORITIES.includes(rawPriority) ? rawPriority : 'All';

  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('due-asc');

  const updateParam = (key, value, defaultValue) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value === defaultValue) {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }
    setSearchParams(nextParams, { replace: true });
  };

  const handleCategoryChange = (nextCategory) => updateParam('category', nextCategory, 'All');
  const handleStatusChange = (nextStatus) => updateParam('status', nextStatus, 'all');
  const handlePriorityChange = (nextPriority) => updateParam('priority', nextPriority, 'All');

  const clearFilters = () => {
    setSearchQuery('');
    setSortBy('due-asc');
    setSearchParams({}, { replace: true });
  };

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'All' ||
    selectedStatus !== 'all' ||
    selectedPriority !== 'All' ||
    sortBy !== 'due-asc';

  const displayedTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (selectedCategory !== 'All' && task.category !== selectedCategory) {
        return false;
      }

      if (selectedPriority !== 'All' && (task.priority || 'Medium') !== selectedPriority) {
        return false;
      }

      if (selectedStatus === 'pending' && task.status !== 'pending') {
        return false;
      }

      if (selectedStatus === 'completed' && task.status !== 'completed') {
        return false;
      }

      if (selectedStatus === 'overdue' && !isTaskOverdue(task, todayISO)) {
        return false;
      }

      if (query) {
        const titleMatch = task.title.toLowerCase().includes(query);
        const descriptionMatch = (task.description || '').toLowerCase().includes(query);
        return titleMatch || descriptionMatch;
      }

      return true;
    });

    if (sortBy === 'priority') {
      return sortTasksByPriority(filtered);
    }
    return sortTasksByDueDate(filtered, sortBy === 'due-desc' ? 'desc' : 'asc');
  }, [tasks, searchQuery, selectedCategory, selectedStatus, selectedPriority, sortBy, todayISO]);

  return (
    <div className="page-container">
      <header className="page-header">
        <div className="page-header-copy">
          <div className="eyebrow">Workspace Index</div>
          <h1 className="page-title">All Tasks</h1>
          <p className="page-subtitle">
            Search, filter by category, priority, or status, and sort every deadline in your semester.
          </p>
        </div>

        <div className="page-header-actions">
          <Link to="/add-task" className="btn btn-primary">
            <Plus size={16} strokeWidth={2.2} />
            New Task
          </Link>
        </div>
      </header>

      <section className="controls-panel" aria-label="Task search and filters">
        <div className="controls-top">
          <div className="search-field">
            <Search size={16} className="search-field-icon" aria-hidden="true" />
            <input
              id="task-search"
              type="search"
              className="search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tasks by title or description..."
              aria-label="Search tasks by title or description"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <select
            id="category-filter"
            className="control-select"
            value={selectedCategory}
            onChange={(e) => handleCategoryChange(e.target.value)}
            aria-label="Filter by category"
          >
            <option value="All">All Categories</option>
            {TASK_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            id="priority-filter"
            className="control-select"
            value={selectedPriority}
            onChange={(e) => handlePriorityChange(e.target.value)}
            aria-label="Filter by priority"
          >
            <option value="All">All Priorities</option>
            {TASK_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {priority} Priority
              </option>
            ))}
          </select>

          <select
            id="status-filter"
            className="control-select"
            value={selectedStatus}
            onChange={(e) => handleStatusChange(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="overdue">Overdue</option>
            <option value="completed">Completed</option>
          </select>

          <select
            id="sort-filter"
            className="control-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort tasks"
          >
            <option value="due-asc">Due: Soonest First</option>
            <option value="due-desc">Due: Latest First</option>
            <option value="priority">Priority: High to Low</option>
          </select>
        </div>

        <div className="category-pills-row">
          <div className="category-pills" role="group" aria-label="Quick category filter">
            <button
              type="button"
              className={`filter-pill${selectedCategory === 'All' ? ' is-active' : ''}`}
              onClick={() => handleCategoryChange('All')}
              aria-pressed={selectedCategory === 'All'}
            >
              All
            </button>
            {TASK_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={`filter-pill${selectedCategory === category ? ' is-active' : ''}`}
                onClick={() => handleCategoryChange(category)}
                aria-pressed={selectedCategory === category}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="results-summary">
            <span>
              Showing <strong>{displayedTasks.length}</strong> of <strong>{tasks.length}</strong>{' '}
              {tasks.length === 1 ? 'task' : 'tasks'}
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={clearFilters}
              >
                <RotateCcw size={13} />
                Reset
              </button>
            )}
          </div>
        </div>
      </section>

      <TaskList
        tasks={displayedTasks}
        emptyState={
          tasks.length === 0 ? (
            <EmptyState
              icon={Plus}
              title="Your workspace is empty"
              description="You do not have any tasks saved yet. Add an assignment, exam, project, or personal goal to get started."
              action={
                <Link to="/add-task" className="btn btn-primary">
                  <Plus size={15} />
                  Create First Task
                </Link>
              }
            />
          ) : (
            <EmptyState
              icon={SearchX}
              title="No matching tasks"
              description="No tasks matched your current search query and filter selection. Try adjusting or clearing your filters."
              action={
                <button type="button" className="btn btn-secondary" onClick={clearFilters}>
                  <RotateCcw size={14} />
                  Clear All Filters
                </button>
              }
            />
          )
        }
      />
    </div>
  );
}

export default AllTasks;
