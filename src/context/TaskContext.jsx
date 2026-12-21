import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef } from 'react';
import {
  createTask,
  deleteTask,
  getTasks,
  STORAGE_KEY,
  toggleTaskStatus,
  updateTask,
} from '../services/taskStorage';

const TaskContext = createContext(null);

const initialState = {
  tasks: [],
  toasts: [],
  confirmDialog: null,
};

function taskReducer(state, action) {
  switch (action.type) {
    case 'SET_TASKS':
      return { ...state, tasks: action.payload };
    case 'ADD_TASK':
      return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id ? action.payload : task
        ),
      };
    case 'DELETE_TASK':
      return {
        ...state,
        tasks: state.tasks.filter((task) => task.id !== action.payload),
      };
    case 'ADD_TOAST':
      return {
        ...state,
        toasts: [...state.toasts.slice(-2), action.payload],
      };
    case 'DISMISS_TOAST':
      return {
        ...state,
        toasts: state.toasts.filter((toast) => toast.id !== action.payload),
      };
    case 'OPEN_CONFIRM':
      return { ...state, confirmDialog: action.payload };
    case 'CLOSE_CONFIRM':
      return { ...state, confirmDialog: null };
    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(taskReducer, initialState, (base) => ({
    ...base,
    tasks: getTasks(),
  }));

  const toastTimersRef = useRef(new Map());

  useEffect(() => {
    const handleStorageSync = (event) => {
      if (event.key === STORAGE_KEY) {
        dispatch({ type: 'SET_TASKS', payload: getTasks() });
      }
    };

    window.addEventListener('storage', handleStorageSync);
    return () => {
      window.removeEventListener('storage', handleStorageSync);
      toastTimersRef.current.forEach((timerId) => clearTimeout(timerId));
      toastTimersRef.current.clear();
    };
  }, []);

  const dismissToast = useCallback((id) => {
    const existingTimer = toastTimersRef.current.get(id);
    if (existingTimer) {
      clearTimeout(existingTimer);
      toastTimersRef.current.delete(id);
    }
    dispatch({ type: 'DISMISS_TOAST', payload: id });
  }, []);

  const showToast = useCallback(
    ({ title, message = '', type = 'success', actionLabel, actionTo, duration = 3600 }) => {
      const id = `toast-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
      dispatch({
        type: 'ADD_TOAST',
        payload: { id, title, message, type, actionLabel, actionTo },
      });

      const timerId = setTimeout(() => {
        dismissToast(id);
      }, duration);
      toastTimersRef.current.set(id, timerId);
    },
    [dismissToast]
  );

  const closeConfirm = useCallback(() => {
    dispatch({ type: 'CLOSE_CONFIRM' });
  }, []);

  const requestConfirm = useCallback((options) => {
    dispatch({ type: 'OPEN_CONFIRM', payload: options });
  }, []);

  const addTask = useCallback(
    (taskInput) => {
      const created = createTask(taskInput);
      if (created) {
        dispatch({ type: 'ADD_TASK', payload: created });
        showToast({
          title: 'Task created',
          message: `"${created.title}" added to your workspace.`,
          type: 'success',
          actionLabel: 'View task',
          actionTo: `/tasks/${created.id}`,
        });
      }
      return created;
    },
    [showToast]
  );

  const editTask = useCallback(
    (taskId, updates) => {
      const updated = updateTask(taskId, updates);
      if (updated) {
        dispatch({ type: 'UPDATE_TASK', payload: updated });
        showToast({
          title: 'Changes saved',
          message: `"${updated.title}" has been updated.`,
          type: 'success',
        });
      }
      return updated;
    },
    [showToast]
  );

  const removeTask = useCallback(
    (taskId, taskTitle) => {
      const removed = deleteTask(taskId);
      if (removed) {
        dispatch({ type: 'DELETE_TASK', payload: taskId });
        showToast({
          title: 'Task deleted',
          message: taskTitle ? `"${taskTitle}" was removed.` : 'Task was removed.',
          type: 'neutral',
        });
      }
      return removed;
    },
    [showToast]
  );

  const toggleStatus = useCallback(
    (taskId) => {
      const updated = toggleTaskStatus(taskId);
      if (updated) {
        dispatch({ type: 'UPDATE_TASK', payload: updated });
        const completed = updated.status === 'completed';
        showToast({
          title: completed ? 'Marked completed' : 'Reopened task',
          message: `"${updated.title}" moved to ${completed ? 'completed' : 'pending'}.`,
          type: 'success',
        });
      }
      return updated;
    },
    [showToast]
  );

  const getTask = useCallback(
    (taskId) => state.tasks.find((task) => task.id === taskId) || null,
    [state.tasks]
  );

  const value = useMemo(
    () => ({
      tasks: state.tasks,
      toasts: state.toasts,
      confirmDialog: state.confirmDialog,
      getTask,
      addTask,
      editTask,
      removeTask,
      toggleStatus,
      showToast,
      dismissToast,
      requestConfirm,
      closeConfirm,
    }),
    [
      state.tasks,
      state.toasts,
      state.confirmDialog,
      getTask,
      addTask,
      editTask,
      removeTask,
      toggleStatus,
      showToast,
      dismissToast,
      requestConfirm,
      closeConfirm,
    ]
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
}
