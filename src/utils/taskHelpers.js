import { TASK_CATEGORIES } from '../data/sampleTasks';

export function getLocalTodayISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function parseISODate(dateStr) {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return null;
  }
  const [year, month, day] = dateStr.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

export function isValidISODate(dateStr) {
  return parseISODate(dateStr) !== null;
}

export function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function formatLongDate(date = new Date()) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatShortDate(dateStr) {
  const date = parseISODate(dateStr);
  if (!date) return dateStr || 'No date';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

export function formatCompactDate(dateStr) {
  const date = parseISODate(dateStr);
  if (!date) return dateStr || 'No date';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
  }).format(date);
}

export function getDaysDifference(dueDateStr, todayISO = getLocalTodayISO()) {
  const due = parseISODate(dueDateStr);
  const today = parseISODate(todayISO);
  if (!due || !today) return null;
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((due.getTime() - today.getTime()) / msPerDay);
}

export function isTaskOverdue(task, todayISO = getLocalTodayISO()) {
  if (!task || task.status === 'completed' || !task.dueDate) {
    return false;
  }
  return task.dueDate < todayISO;
}

export function isTaskDueToday(task, todayISO = getLocalTodayISO()) {
  if (!task || task.status === 'completed' || !task.dueDate) {
    return false;
  }
  return task.dueDate === todayISO;
}

export function getRelativeDueLabel(task, todayISO = getLocalTodayISO()) {
  if (!task || !task.dueDate) return 'No due date';
  if (task.status === 'completed') {
    return `Completed · ${formatCompactDate(task.dueDate)}`;
  }

  const diff = getDaysDifference(task.dueDate, todayISO);
  if (diff === null) return formatCompactDate(task.dueDate);
  if (diff < -1) return `Overdue by ${Math.abs(diff)} days`;
  if (diff === -1) return 'Overdue by 1 day';
  if (diff === 0) return 'Due today';
  if (diff === 1) return 'Due tomorrow';
  if (diff <= 7) return `In ${diff} days`;
  return formatCompactDate(task.dueDate);
}

export function sortTasksByDueDate(tasks, direction = 'asc') {
  const copy = [...tasks];
  copy.sort((a, b) => {
    const aDate = a.dueDate || '9999-12-31';
    const bDate = b.dueDate || '9999-12-31';
    const cmp = aDate.localeCompare(bDate);
    if (cmp !== 0) {
      return direction === 'desc' ? -cmp : cmp;
    }
    return a.title.localeCompare(b.title);
  });
  return copy;
}

export const PRIORITY_RANK = {
  High: 0,
  Medium: 1,
  Low: 2,
};

export function sortTasksByPriority(tasks) {
  const copy = [...tasks];
  copy.sort((a, b) => {
    const aRank = PRIORITY_RANK[a.priority] ?? 1;
    const bRank = PRIORITY_RANK[b.priority] ?? 1;
    if (aRank !== bRank) {
      return aRank - bRank;
    }
    const aDate = a.dueDate || '9999-12-31';
    const bDate = b.dueDate || '9999-12-31';
    return aDate.localeCompare(bDate);
  });
  return copy;
}

export function computeTaskStats(tasks, todayISO = getLocalTodayISO()) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const pending = total - completed;
  const overdue = tasks.filter((t) => isTaskOverdue(t, todayISO)).length;
  const dueToday = tasks.filter((t) => isTaskDueToday(t, todayISO)).length;
  const highPriority = tasks.filter(
    (t) => t.status === 'pending' && t.priority === 'High'
  ).length;
  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

  const byCategory = TASK_CATEGORIES.map((category) => {
    const catTasks = tasks.filter((t) => t.category === category);
    const catCompleted = catTasks.filter((t) => t.status === 'completed').length;
    return {
      category,
      total: catTasks.length,
      pending: catTasks.length - catCompleted,
      completed: catCompleted,
    };
  });

  return {
    total,
    pending,
    completed,
    overdue,
    dueToday,
    highPriority,
    completionRate,
    byCategory,
  };
}
