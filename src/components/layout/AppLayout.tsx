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
    <div className="max-w-2xl mx-auto p-3 sm:p-5 min-h-screen flex flex-col w-full">
      <header className="flex justify-between items-center mb-4 sm:mb-6 w-full">
        <h1 className="text-xl sm:text-2xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
          Daily.
        </h1>
        
        <div className="flex items-center gap-2 sm:gap-3">
          <button onClick={toggleTheme} className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white dark:bg-gray-800 shadow-sm flex items-center justify-center hover:scale-105 transition-transform text-sm">
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
          {user && (
            <button onClick={logout} className="text-xs font-medium text-gray-500 hover:text-gray-900 dark:hover:text-gray-300">
              Выйти
            </button>
          )}
        </div>
      </header>

      <div className="mb-3 sm:mb-4 w-full"><QuickAdd /></div>

      <nav className="flex gap-1 mb-4 sm:mb-6 p-1 bg-white/60 dark:bg-gray-800/60 backdrop-blur-md rounded-xl shadow-sm border border-gray-200/50 dark:border-gray-700/50 sticky top-2 z-20 w-full">
        {tabs.map((tab) => {
          const isActive = location.pathname === tab.path;
          return (
            <button
              key={tab.path}
              onClick={() => navigate(tab.path)}
              className={`
                flex-1 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all duration-300 truncate
                ${isActive 
                  ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' 
                  : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-200'}
              `}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      <main className="flex-1 flex flex-col w-full min-h-0">
        <div key={location.pathname} className="animate-in flex-1 w-full">
          <Outlet />
        </div>
      </main>
    </div>
  );
}