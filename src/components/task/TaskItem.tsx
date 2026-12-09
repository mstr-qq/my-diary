import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTasksStore } from '../../store/tasksStore';
import type { Task, Priority } from '../../types';
import { EditTaskModal } from './EditTaskModal';
import { format, parseISO } from 'date-fns';
import { ru } from 'date-fns/locale';

const PRIORITY_BG: Record<Priority, string> = {
  low: 'bg-emerald-50/60 dark:bg-emerald-900/10 border-l-emerald-400',
  medium: 'bg-amber-50/60 dark:bg-amber-900/10 border-l-amber-400',
  high: 'bg-red-50/60 dark:bg-red-900/10 border-l-red-500',
};

export function TaskItem({ task, index }: { task: Task; index: number }) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const toggleTask = useTasksStore((state) => state.toggleTask);
  const deleteTask = useTasksStore((state) => state.deleteTask);

  // Разбиваем время на начало и конец, если это диапазон
  let startTime = task.dueTime?.split('-')[0].slice(0, 5);
  let endTime = task.dueTime?.split('-')[1]?.slice(0, 5);
  
  // Если время не диапазон, а одиночное
  if (task.dueTime && !endTime) {
    startTime = task.dueTime.slice(0, 5);
  }

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.15, delay: index * 0.02 }}
        className={`
          group flex items-center gap-3 p-3 rounded-xl border border-gray-100/50 dark:border-gray-700/50 border-l-4 shadow-sm hover:shadow-md transition-all backdrop-blur-sm w-full min-w-0
          ${PRIORITY_BG[task.priority]}
          ${task.status === 'done' ? 'opacity-60 grayscale' : 'opacity-100'}
        `}
      >
        {/* Колонка времени: строго фиксированная ширина */}
        <div className="w-12 flex-shrink-0 flex flex-col items-center justify-center border-r border-gray-200/50 dark:border-gray-700/50 pr-2">
          {startTime ? (
            <>
              <span className="text-[11px] font-bold text-gray-700 dark:text-gray-300 leading-none">{startTime}</span>
              {endTime && (
                <span className="text-[10px] font-medium text-gray-400 leading-none mt-1">{endTime}</span>
              )}
            </>
          ) : (
            <span className="text-[10px] text-gray-400">—</span>
          )}
        </div>

        {/* Чекбокс */}
        <button 
          onClick={() => toggleTask(task.id, task.status)}
          className={`
            w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all
            ${task.status === 'done' ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300 dark:border-gray-600 hover:border-indigo-500'}
          `}
        >
          {task.status === 'done' && (
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          )}
        </button>

        {/* Контент: min-w-0 ОЧЕНЬ важен, чтобы truncate работал */}
        <div onClick={() => setIsEditOpen(true)} className="flex-1 min-w-0 cursor-pointer flex flex-col gap-0.5">
          <p className={`text-sm font-semibold truncate ${task.status === 'done' ? 'line-through text-gray-400' : 'text-gray-900 dark:text-gray-100'}`}>
            {task.title}
          </p>
          
          {task.description && (
            <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate">
              {task.description}
            </p>
          )}

          {/* Теги и дата */}
          <div className="flex flex-wrap gap-1 mt-1">
            {task.dueDate && task.dueDate !== new Date().toISOString().split('T')[0] && (
              <span className="text-[9px] font-medium bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 px-1.5 py-0.5 rounded">
                {format(parseISO(task.dueDate), 'd MMM', { locale: ru })}
              </span>
            )}
            {task.tags.map(tag => (
              <span key={tag} className="text-[9px] font-medium bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 px-1.5 py-0.5 rounded truncate max-w-[80px]">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Удалить: фиксированная ширина */}
        <button 
          onClick={(e) => { e.stopPropagation(); deleteTask(task.id); }}
          className="w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 transition-all flex-shrink-0"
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