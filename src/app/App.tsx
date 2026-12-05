import { useEffect } from 'react';
import { useAuthStore } from '../store/authStore';
import { useTasksStore } from '../store/tasksStore';
import { AppRouter } from './Router';

export default function App() {
  const { loading, initialize, user } = useAuthStore();
  const fetchTasks = useTasksStore((state) => state.fetchTasks);

  // 1. Инициализация Supabase Auth при старте
  useEffect(() => {
    initialize();
  }, [initialize]);

  // 2. Загрузка задач, как только появляется пользователь
  useEffect(() => {
    if (user) {
      fetchTasks();
    }
  }, [user, fetchTasks]);

  // Пока проверяем сессию — показываем заглушку на весь экран
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50 dark:bg-gray-900">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return <AppRouter />;
}