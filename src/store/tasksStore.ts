import { create } from 'zustand';
import { supabase } from '../services/supabase';
import type { Task, Priority, TaskStatus } from '../types';

interface TasksState {
  tasks: Task[];
  isLoading: boolean;
  fetchTasks: () => Promise<void>;
  addTask: (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt' | 'status'>) => Promise<void>;
  toggleTask: (id: string, currentStatus: TaskStatus) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  moveToTomorrow: (id: string) => Promise<void>;
}

export const useTasksStore = create<TasksState>((set, get) => ({
  tasks: [],
  isLoading: false,

  fetchTasks: async () => {
    set({ isLoading: true });
    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Ошибка загрузки задач:', error);
      set({ isLoading: false });
      return;
    }

    if (data) {
      const mappedTasks: Task[] = data.map((dbTask) => ({
        id: dbTask.id,
        title: dbTask.title,
        description: dbTask.description || undefined, // <-- Добавили
        status: dbTask.status as TaskStatus,
        priority: dbTask.priority as Priority,
        tags: dbTask.tags || [],
        dueDate: dbTask.due_date || undefined,
        dueTime: dbTask.due_time || undefined,
        createdAt: dbTask.created_at,
        updatedAt: dbTask.updated_at,
        completedAt: dbTask.completed_at || undefined,
      }));
      set({ tasks: mappedTasks });
    }
    set({ isLoading: false });
  },

  addTask: async (taskData) => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data, error } = await supabase
      .from('tasks')
      .insert([
        {
          user_id: user.id,
          title: taskData.title,
          description: taskData.description, // <-- Добавили
          priority: taskData.priority,
          tags: taskData.tags,
          due_date: taskData.dueDate,
          due_time: taskData.dueTime,
          status: 'active',
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Ошибка добавления:', error);
      return;
    }
    if (data) get().fetchTasks();
  },

  toggleTask: async (id, currentStatus) => {
    const newStatus: TaskStatus = currentStatus === 'done' ? 'active' : 'done';
    const completedAt = newStatus === 'done' ? new Date().toISOString() : null;

    set((state) => ({
      tasks: state.tasks.map((t) => t.id === id ? { ...t, status: newStatus, completedAt: completedAt || undefined } : t),
    }));

    const { error } = await supabase
      .from('tasks')
      .update({ status: newStatus, completed_at: completedAt, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Ошибка обновления статуса:', error);
      get().fetchTasks();
    }
  },

  deleteTask: async (id) => {
    set((state) => ({ tasks: state.tasks.filter((t) => t.id !== id) }));
    const { error } = await supabase.from('tasks').delete().eq('id', id);
    if (error) {
      console.error('Ошибка удаления:', error);
      get().fetchTasks();
    }
  },

  updateTask: async (id, updates) => {
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
    }));

    const { error } = await supabase
      .from('tasks')
      .update({
        title: updates.title,
        description: updates.description, // <-- Добавили
        priority: updates.priority,
        due_date: updates.dueDate,
        due_time: updates.dueTime,
      })
      .eq('id', id);

    if (error) {
      console.error('Ошибка обновления:', error);
      get().fetchTasks();
    }
  },

  moveToTomorrow: async (id) => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    set((state) => ({
      tasks: state.tasks.map((t) => t.id === id ? { ...t, dueDate: tomorrowStr } : t),
    }));

    const { error } = await supabase
      .from('tasks')
      .update({ due_date: tomorrowStr, updated_at: new Date().toISOString() })
      .eq('id', id);

    if (error) {
      console.error('Ошибка переноса на завтра:', error);
      get().fetchTasks();
    }
  },
}));