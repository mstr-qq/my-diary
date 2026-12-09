import { createPortal } from 'react-dom'; // <-- Добавили импорт
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import type { Task } from '../../types';
import { TaskItem } from './TaskItem';
import { sortTasks } from '../../utils/tasks';

interface DayModalProps {
  date: Date;
  tasks: Task[];
  onClose: () => void;
}

export function DayModal({ date, tasks, onClose }: DayModalProps) {
  const sortedTasks = sortTasks(tasks);

  // Рендерим модалку напрямую в body
  return createPortal(
    <div 
      className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/60 backdrop-blur-sm" 
      onClick={onClose}
    >
      <motion.div
        initial={{ y: '100%', opacity: 0.5 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0.5 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-3xl shadow-2xl w-full max-w-2xl h-[85vh] sm:h-auto sm:max-h-[85vh] flex flex-col border-t sm:border border-gray-100 dark:border-gray-800"
      >
        {/* Заголовок */}
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-gray-100 dark:border-gray-800 sticky top-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md z-10 rounded-t-3xl">
          <div>
            <h2 className="text-2xl font-black text-gray-900 dark:text-white capitalize">
              {format(date, 'd MMMM', { locale: ru })}
            </h2>
            <p className="text-sm text-gray-500 font-medium">
              {format(date, 'EEEE', { locale: ru })} • {sortedTasks.length} {sortedTasks.length === 1 ? 'задача' : 'задач'}
            </p>
          </div>
          <button 
            onClick={onClose} 
            className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:text-gray-900 hover:bg-gray-200 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Список задач */}
        <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col gap-3">
          {sortedTasks.length > 0 ? (
            sortedTasks.map((task, idx) => (
              <TaskItem key={task.id} task={task} index={idx} />
            ))
          ) : (
            <div className="text-center text-gray-500 dark:text-gray-400 py-20 flex flex-col items-center">
              <span className="text-5xl mb-4">🏖️</span>
              <p className="font-medium">На этот день задач нет</p>
              <p className="text-sm text-gray-400 mt-1">Самое время отдохнуть</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>,
    document.body // <-- Указываем, куда рендерить
  );
}