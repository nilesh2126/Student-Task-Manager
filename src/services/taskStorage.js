import { sampleTasks, TASK_CATEGORIES, TASK_PRIORITIES } from '../data/sampleTasks';

const STORAGE_KEY = 'student_task_manager_tasks';

function generateTaskId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `task-${crypto.randomUUID().slice(0, 8)}`;
  }
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).slice(2, 7);
  return `task-${timestamp}-${randomPart}`;
}

function normalizeTask(task) {
  if (!task || typeof task !== 'object') {
    return null;
  }

  const id = typeof task.id === 'string' && task.id.trim() ? task.id.trim() : generateTaskId();
  const title = typeof task.title === 'string' ? task.title.trim() : '';
  const description = typeof task.description === 'string' ? task.description.trim() : '';
  const category = TASK_CATEGORIES.includes(task.category) ? task.category : TASK_CATEGORIES[0];
  const priority = TASK_PRIORITIES.includes(task.priority) ? task.priority : 'Medium';
  const dueDate = typeof task.dueDate === 'string' ? task.dueDate.trim() : '';
  const status = task.status === 'completed' ? 'completed' : 'pending';
  const notes = typeof task.notes === 'string' ? task.notes.trim() : '';

  if (!title) {
    return null;
  }

  return {
    id,
    title,
    description,
    category,
    priority,
    dueDate,
    status,
    notes,
  };
}

function getStorage() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage;
    }
  } catch {
    return null;
  }
  return null;
}

/**
 * Retrieve all tasks from LocalStorage.
 * Seeds sampleTasks only when storage has no saved key yet or contains malformed data.
 * Preserves an intentionally empty array ([]).
 */
export function getTasks() {
  const storage = getStorage();
  if (!storage) {
    return sampleTasks.map((task) => ({ ...task }));
  }

  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === null) {
      const seeded = sampleTasks.map((task) => ({ ...task }));
      saveTasks(seeded);
      return seeded;
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      const seeded = sampleTasks.map((task) => ({ ...task }));
      saveTasks(seeded);
      return seeded;
    }

    return parsed.map(normalizeTask).filter(Boolean);
  } catch {
    const seeded = sampleTasks.map((task) => ({ ...task }));
    saveTasks(seeded);
    return seeded;
  }
}

/**
 * Persist the full task list to LocalStorage.
 * Returns the saved array.
 */
export function saveTasks(tasks) {
  const safeTasks = Array.isArray(tasks) ? tasks.map(normalizeTask).filter(Boolean) : [];
  const storage = getStorage();

  if (storage) {
    try {
      storage.setItem(STORAGE_KEY, JSON.stringify(safeTasks));
    } catch (error) {
      console.error('Failed to save tasks to LocalStorage:', error);
    }
  }

  return safeTasks;
}

/**
 * Find a single task by ID.
 */
export function getTaskById(taskId) {
  const tasks = getTasks();
  return tasks.find((task) => task.id === taskId) || null;
}

/**
 * Create a new task, persist it to LocalStorage, and return the created task.
 */
export function createTask(taskInput) {
  if (!taskInput || typeof taskInput !== 'object') {
    return null;
  }

  const tasks = getTasks();
  const existingIds = new Set(tasks.map((t) => t.id));
  let id = generateTaskId();
  while (existingIds.has(id)) {
    id = generateTaskId();
  }

  const newTask = normalizeTask({
    ...taskInput,
    id,
    status: 'pending',
  });

  if (!newTask) {
    return null;
  }

  const updatedTasks = [newTask, ...tasks];
  saveTasks(updatedTasks);
  return newTask;
}

/**
 * Update an existing task by ID, persist changes, and return the updated task.
 */
export function updateTask(taskId, updates) {
  const tasks = getTasks();
  let updatedTask = null;

  const nextTasks = tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }
    const merged = normalizeTask({
      ...task,
      ...updates,
      id: task.id,
    });
    updatedTask = merged || task;
    return updatedTask;
  });

  if (!updatedTask) {
    return null;
  }

  saveTasks(nextTasks);
  return updatedTask;
}

/**
 * Delete a task by ID and persist the updated list.
 * Returns true if a task was removed, false otherwise.
 */
export function deleteTask(taskId) {
  const tasks = getTasks();
  const nextTasks = tasks.filter((task) => task.id !== taskId);

  if (nextTasks.length === tasks.length) {
    return false;
  }

  saveTasks(nextTasks);
  return true;
}

/**
 * Toggle task status between 'pending' and 'completed' and persist the change.
 * Returns the updated task or null if not found.
 */
export function toggleTaskStatus(taskId) {
  const tasks = getTasks();
  let toggledTask = null;

  const nextTasks = tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }
    toggledTask = {
      ...task,
      status: task.status === 'completed' ? 'pending' : 'completed',
    };
    return toggledTask;
  });

  if (!toggledTask) {
    return null;
  }

  saveTasks(nextTasks);
  return toggledTask;
}

export { STORAGE_KEY };
