import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasksStore } from '../../store/tasksStore';
import type { Task, Priority } from '../../types';
import { EditTaskModal } from './EditTaskModal';
import { format, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';

const PRIORITY_BG: Record<Priority, string> = {
  low: 'bg-emerald-500/5 dark:bg-emerald-500/10 border-l-emerald-500/80',
  medium: 'bg-amber-500/5 dark:bg-amber-500/10 border-l-amber-500/80',
  high: 'bg-red-500/5 dark:bg-red-500/10 border-l-red-500/80',
};

export function TaskItem({ task, index }: { task: Task; index: number }) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const toggleTask = useTasksStore((state) => state.toggleTask);
  const deleteTask = useTasksStore((state) => state.deleteTask);

  let startTime = task.dueTime?.split('-')[0].slice(0, 5);
  let endTime = task.dueTime?.split('-')[1]?.slice(0, 5);
  if (task.dueTime && !endTime) startTime = task.dueTime.slice(0, 5);

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.15, delay: index * 0.02 }}
        className={`
          group flex items-center gap-2 p-3 rounded-2xl border border-white/40 dark:border-gray-700/40 border-l-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_4px_15px_rgba(0,0,0,0.05)] transition-all backdrop-blur-md w-full min-w-0
          ${PRIORITY_BG[task.priority]}
          ${task.status === 'done' ? 'opacity-50 grayscale' : 'opacity-100'}
        `}
      >
        <div className="w-10 flex-shrink-0 flex flex-col items-center justify-center border-r border-gray-300/30 dark:border-gray-600/30 pr-2">
          {startTime ? (
            <>
              <span className="text-[11px] font-bold text-gray-800 dark:text-gray-200 leading-none">{startTime}</span>
              {endTime && <span className="text-[9px] font-medium text-gray-500 leading-none mt-1">{endTime}</span>}
            </>
          ) : (
            <span className="text-[10px] text-gray-400">—</span>
          )}
        </div>

        <button 
          onClick={() => toggleTask(task.id, task.status)}
          className={`
            w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all backdrop-blur-sm
            ${task.status === 'done' ? 'border-indigo-500 bg-indigo-500' : 'border-gray-400/50 dark:border-gray-500/50 hover:border-indigo-500'}
          `}
        >
          {task.status === 'done' && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
          )}
        </button>

        <div onClick={() => setIsEditOpen(true)} className="flex-1 min-w-0 cursor-pointer flex flex-col gap-0.5">
          <p className={`text-sm font-semibold truncate ${task.status === 'done' ? 'line-through text-gray-400' : 'text-gray-900 dark:text-gray-100'}`}>{task.title}</p>
          {task.description && <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">{task.description}</p>}
          <div className="flex flex-wrap gap-1 mt-1">
            {task.dueDate && task.dueDate !== new Date().toISOString().split('T')[0] && (
              <span className="text-[9px] font-medium bg-black/5 dark:bg-white/10 backdrop-blur-sm px-1.5 py-0.5 rounded text-gray-600 dark:text-gray-400">
                {format(parseISO(task.dueDate), 'd MMM', { locale: ru })}
              </span>
            )}
            {task.tags.map(tag => (
              <span key={tag} className="text-[9px] font-medium bg-indigo-500/10 backdrop-blur-sm text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded truncate max-w-[80px]">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        <button 
          onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
          className="w-8 h-8 flex items-center justify-center opacity-100 md:opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all flex-shrink-0"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </motion.div>

      <AnimatePresence>
        {isEditOpen && <EditTaskModal task={task} onClose={() => setIsEditOpen(false)} />}
      </AnimatePresence>
    </>
  );
}