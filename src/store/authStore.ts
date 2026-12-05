import { create } from 'zustand';
import { supabase } from '../services/supabase';
import type { User } from '../types';

interface AuthState {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  login: (email: string, password: string) => Promise<{ error: string | null }>;
  register: (email: string, password: string) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
  initialize: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,

  setUser: (user) => set({ user }),

  login: async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    console.log('Auth Error:', error.status, error.code, error.message); // ← добавь это
    return { error: error.message };
  }
  set({ user: data.user as User });
  return { error: null };
},

  register: async (email, password) => {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return { error: error.message };
    set({ user: data.user as User });
    return { error: null };
  },

  logout: async () => {
    await supabase.auth.signOut();
    set({ user: null });
  },

  // Инициализация: проверяем, есть ли уже сессия при загрузке страницы
  initialize: () => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      set({ user: session?.user as User ?? null, loading: false });
    });

    // Слушаем изменения авторизации (например, если пользователь вошёл в другой вкладке)
    supabase.auth.onAuthStateChange((_event, session) => {
      set({ user: session?.user as User ?? null });
    });
  },
}));