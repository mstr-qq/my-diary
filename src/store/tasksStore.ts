import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Task } from '../types';

interface TasksState {
  tasks: Task[];
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
}

export const useTasksStore = create<TasksState>()(
  persist(
    (set) => ({
      tasks: [],

      addTask: (taskData) => set((state) => ({
        tasks: [
          ...state.tasks,
          {
            ...taskData,
            id: crypto.randomUUID(),
            status: 'active',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        ],
      })),

      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map((task) => {
          if (task.id !== id) return task;
          const isDone = task.status === 'done';
          return {
            ...task,
            status: isDone ? 'active' : 'done',
            completedAt: isDone ? undefined : new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
        }),
      })),

      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
      })),

      updateTask: (id, updates) => set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id
            ? { ...task, ...updates, updatedAt: new Date().toISOString() }
            : task
        ),
      })),
    }),
    {
      name: 'diary-tasks-storage',
    }
  )
);