import type { Task } from '../types';

// Сортирует задачи: сначала по времени, потом невыполненные, потом по приоритету
export const sortTasks = (tasks: Task[]) => {
  return [...tasks].sort((a, b) => {
    // 1. По времени (если есть)
    if (a.dueTime && b.dueTime) return a.dueTime.localeCompare(b.dueTime);
    if (a.dueTime) return -1;
    if (b.dueTime) return 1;

    // 2. Невыполненные выше выполненных
    if (a.status !== b.status) return a.status === 'done' ? 1 : -1;

    // 3. По приоритету
    const priorityWeight = { high: 3, medium: 2, low: 1 };
    return priorityWeight[b.priority] - priorityWeight[a.priority];
  });
};