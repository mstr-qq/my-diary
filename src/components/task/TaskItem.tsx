import type { PanInfo } from 'framer-motion';
import { motion, useAnimation } from 'framer-motion';
import { useTasksStore } from '../../store/tasksStore';
import type { Priority, Task } from '../../types';
import { Button } from '../ui/Button';

const PRIORITY_GLOW: Record<Priority, string> = {
  low: 'border-l-emerald-500 shadow-[inset_4px_0_0_0_rgb(16,185,129)]',
  medium: 'border-l-amber-500 shadow-[inset_4px_0_0_0_rgb(245,158,11)]',
  high: 'border-l-red-500 shadow-[inset_4px_0_0_0_rgb(239,68,68)]',
};

export function TaskItem({ task, index }: { task: Task; index: number }) {
  const toggleTask = useTasksStore((state) => state.toggleTask);
  const deleteTask = useTasksStore((state) => state.deleteTask);
  const moveToTomorrow = useTasksStore((state) => state.moveToTomorrow);
  
  const controls = useAnimation();
  const today = new Date().toISOString().split('T')[0];
  const isOverdue = task.dueDate && task.dueDate < today && task.status !== 'done';

  const handleDragEnd = async (_e: any, info: PanInfo) => {
    const swipeThreshold = 130;

    if (info.offset.x > swipeThreshold) {
      if (task.status !== 'done') await toggleTask(task.id, task.status);
      controls.start({ x: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    } else if (info.offset.x < -swipeThreshold) {
      await deleteTask(task.id);
    } else {
      controls.start({ x: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    }
  };

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.2, delay: index * 0.05 }}
      // Добавляем relative и overflow-hidden, чтобы фон не вылезал
      className="relative group list-none overflow-hidden rounded-2xl"
    >
      {/* Фон свайпа (под карточкой) */}
      <div className="absolute inset-0 flex justify-between items-center px-6 bg-gray-100 dark:bg-gray-800">
        <span className="text-emerald-500 font-bold">✓ Выполнено</span>
        <span className="text-red-500 font-bold">Удалить 🗑️</span>
      </div>

      <motion.div
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.4}
        onDragEnd={handleDragEnd}
        animate={controls}
        // Убираем bg-white и dark:bg-gray-800 из фона свайпа, чтобы он был виден
        className={`
          relative z-10 flex flex-col gap-2 p-4 rounded-2xl 
          border border-gray-100 dark:border-gray-700 border-l-4 
          cursor-grab active:cursor-grabbing transition-shadow
          ${isOverdue ? 'bg-red-50/50 dark:bg-red-900/10 border-l-red-500' : `bg-white dark:bg-gray-800 ${PRIORITY_GLOW[task.priority]}`}
          ${task.status === 'done' ? 'opacity-50 grayscale' : 'opacity-100'}
        `}
      >
        <div className="flex items-center gap-3">
          <button 
            onClick={() => toggleTask(task.id, task.status)}
            className={`
              w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all
              ${task.status === 'done' 
                ? 'border-indigo-500 bg-indigo-500' 
                : 'border-gray-300 dark:border-gray-600 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30'}
            `}
          >
            {task.status === 'done' && (
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            )}
          </button>

          <span className={`flex-1 text-base font-medium break-words ${task.status === 'done' ? 'line-through text-gray-400' : 'text-gray-900 dark:text-gray-100'}`}>
            {task.title}
          </span>

          <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
            {task.status !== 'done' && (
              <Button variant="ghost" onClick={() => moveToTomorrow(task.id, task.dueDate)} className="p-2 text-gray-400 hover:text-indigo-500">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </Button>
            )}
            <Button variant="ghost" onClick={() => deleteTask(task.id)} className="p-2 text-gray-400 hover:text-red-500">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" /></svg>
            </Button>
          </div>
        </div>

        {/* Метаданные */}
        {(task.dueDate || task.dueTime || task.tags.length > 0) && (
          <div className="flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400 ml-9 mt-1">
            {task.dueDate && (
              <span className={`px-2 py-1 rounded-md flex items-center gap-1 ${isOverdue ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 font-bold' : 'bg-gray-100 dark:bg-gray-700/50'}`}>
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                {isOverdue ? 'Просрочено: ' : ''}{task.dueDate}
              </span>
            )}
            {task.dueTime && (
              <span className="bg-gray-100 dark:bg-gray-700/50 px-2 py-1 rounded-md flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                {task.dueTime}
              </span>
            )}
            {task.tags.map(tag => (
              <span key={tag} className="bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded-md font-medium">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </motion.div>
    </motion.li>
  );
}