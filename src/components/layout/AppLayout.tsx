import { useEffect, useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { QuickAdd } from '../task/QuickAdd';
import { SearchBar } from '../task/SearchBar';
import { useAuthStore } from '../../store/authStore';
import { useUiStore } from '../../store/uiStore';
import { useDeadlineNotifier } from '../../hooks/useDeadlineNotifier';
import { requestNotificationPermission } from '../../services/notifications';

export function AppLayout() {
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useUiStore();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [notifPermission, setNotifPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if ('Notification' in window) {
      setNotifPermission(Notification.permission);
    }
  }, []);

  useDeadlineNotifier();

  const handleEnableNotifications = async () => {
    const granted = await requestNotificationPermission();
    if (granted) {
      setNotifPermission('granted');
      new Notification('Отлично!', { body: 'Теперь я буду напоминать о дедлайнах.' });
    } else {
      setNotifPermission(Notification.permission);
    }
  };

  const tabs = [
    { path: '/', label: 'Сегодня' },
    { path: '/inbox', label: 'Входящие' },
    { path: '/all', label: 'Все' }
  ];

  const activeIndex = tabs.findIndex(tab => tab.path === location.pathname);
  const safeIndex = activeIndex === -1 ? 0 : activeIndex;

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-5 min-h-screen flex flex-col">
      {/* Шапка */}
      <header className="flex justify-between items-center mb-6 px-1">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight">Мой ежедневник</h1>
        
        <div className="flex items-center gap-2 sm:gap-3">
          {notifPermission !== 'granted' && (
            <button 
              onClick={handleEnableNotifications}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-sm sm:text-lg hover:scale-105 transition-transform text-gray-400 hover:text-indigo-500"
              title="Включить напоминания"
            >
              🔔
            </button>
          )}

          <button 
            onClick={toggleTheme}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center text-sm sm:text-lg hover:scale-105 transition-transform"
            title="Сменить тему"
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          
          {user && (
            <button 
              onClick={logout}
              className="text-xs sm:text-sm text-gray-500 hover:text-gray-900 dark:hover:text-gray-300 font-medium transition-colors ml-1"
            >
              Выйти
            </button>
          )}
        </div>
      </header>

      {/* Глобальное поле ввода */}
      <div className="mb-2">
        <QuickAdd />
      </div>

      {/* Поиск */}
      <SearchBar />

      {/* Навигация с CSS-анимацией */}
      <nav className="nav-tabs mb-6 sticky top-4 z-10">
        <div 
          className="nav-tab-indicator"
          style={{
            left: `calc(${safeIndex} * (100% / 3) + 6px)`,
            width: `calc(100% / 3 - 12px)`
          }}
        />

        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`nav-tab-item ${isActive ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'}`}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Контент страницы */}
      <main className="flex-1 relative">
        <div key={location.pathname} className="animate-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}