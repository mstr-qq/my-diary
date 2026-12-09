import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { QuickAdd } from '../task/QuickAdd';
import { useAuthStore } from '../../store/authStore';
import { useUiStore } from '../../store/uiStore';

export function AppLayout() {
  const { user, logout } = useAuthStore();
  const { theme, toggleTheme } = useUiStore();
  const location = useLocation();
  const navigate = useNavigate();

  const tabs = [
    { path: '/', label: 'Дневник' },
    { path: '/calendar', label: 'Календарь' }
  ];

  return (
    // h-[100dvh] — динамическая высота (учитывает панели браузера на iOS/Android)
    <div className="max-w-2xl mx-auto h-[100dvh] flex flex-col w-full px-3 sm:px-5 pt-4">
      
      <header className="flex justify-between items-center mb-4 shrink-0">
        <h1 className="text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400">
          Daily.
        </h1>
        
        <div className="flex items-center gap-2">
          <button onClick={toggleTheme} className="w-9 h-9 rounded-full bg-white/70 dark:bg-gray-800/70 backdrop-blur-md shadow-sm flex items-center justify-center hover:scale-105 transition-transform border border-white/40 dark:border-gray-700/50">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          {user && (
            <button onClick={logout} className="text-xs font-semibold text-gray-500 hover:text-gray-900 dark:hover:text-gray-300 bg-white/50 dark:bg-gray-800/50 px-3 py-2 rounded-xl backdrop-blur-md">
              Выйти
            </button>
          )}
        </div>
      </header>

      <div className="mb-3 shrink-0"><QuickAdd /></div>

      {/* Эффект стекла для навигации */}
      <nav className="flex gap-1 mb-4 p-1 bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white/50 dark:border-gray-700/50 shrink-0">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`
                flex-1 py-2.5 rounded-xl text-sm font-bold transition-all duration-300
                ${isActive 
                  ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'}
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {/* Контент занимает оставшееся место и скроллится внутри */}
      <main className="flex-1 overflow-hidden relative">
        <div key={location.pathname} className="animate-in h-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}