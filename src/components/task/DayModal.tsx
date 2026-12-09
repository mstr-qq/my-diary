import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import type { PanInfo } from 'framer-motion';
import { motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import type { Task } from '../../types';
import { sortTasks } from '../../utils/tasks';
import { TaskItem } from './TaskItem';

interface DayModalProps {
  date: Date;
  tasks: Task[];
  onClose: () => void;
}

export function DayModal({ date, tasks, onClose }: DayModalProps) {
  const sortedTasks = sortTasks(tasks);

  const handleDragEnd = (_e: any, info: PanInfo) => {
    if (info.offset.y > 100 || info.velocity.y > 500) onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[9999] flex items-end sm:items-center justify-center p-0 sm:p-6 bg-black/30 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        drag="y"
        dragConstraints={{ top: 0, bottom: 0 }}
        dragElastic={{ top: 0, bottom: 0.5 }}
        onDragEnd={handleDragEnd}
        onClick={(e) => e.stopPropagation()}
        className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl rounded-t-3xl sm:rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] w-full max-w-2xl h-[85dvh] sm:h-auto sm:max-h-[85dvh] flex flex-col border-t sm:border border-white/60 dark:border-gray-700/50"
      >
        <div className="w-12 h-1.5 bg-gray-400/30 dark:bg-gray-600/50 rounded-full mx-auto mt-3 sm:hidden shrink-0" />
        
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-white/30 dark:border-gray-800/30 sticky top-0 bg-white/30 dark:bg-gray-900/30 backdrop-blur-md z-10 rounded-t-3xl shrink-0">
          <div>
            <h2 className="text-2xl font-black text-gray-900 dark:text-white capitalize">{format(date, 'd MMMM', { locale: ru })}</h2>
            <p className="text-sm text-gray-500 font-medium">{format(date, 'EEEE', { locale: ru })} • {sortedTasks.length} {sortedTasks.length === 1 ? 'задача' : 'задач'}</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 rounded-full bg-black/5 dark:bg-white/5 backdrop-blur-sm flex items-center justify-center text-gray-500 hover:text-gray-900 transition-colors">
            ✕
          </button>
        </div>

        <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col gap-3">
          {sortedTasks.length > 0 ? (
            sortedTasks.map((task, idx) => <TaskItem key={task.id} task={task} index={idx} />)
          ) : (
            <div className="text-center text-gray-500 dark:text-gray-400 py-20 flex flex-col items-center">
              <span className="text-5xl mb-4 opacity-50">🏖️</span>
              <p className="font-medium">На этот день задач нет</p>
            </div>
          )}
        </div>
      </motion.div>
    </div>,
    document.body
  );
}