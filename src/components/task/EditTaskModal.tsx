import { useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import type { Task } from '../../types';
import { useTasksStore } from '../../store/tasksStore';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';

interface EditTaskModalProps {
  task: Task;
  onClose: () => void;
}

export function EditTaskModal({ task, onClose }: EditTaskModalProps) {
  const updateTask = useTasksStore((state) => state.updateTask);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description || '');
  const [dueDate, setDueDate] = useState(task.dueDate || '');
  const [dueTime, setDueTime] = useState(task.dueTime ? task.dueTime.slice(0, 5) : '');

  const handleSave = () => {
    if (!title.trim()) return;
    updateTask(task.id, { title, description, dueDate, dueTime });
    onClose();
  };

  return createPortal(
    <div className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/30 backdrop-blur-sm" onClick={onClose}>
      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl rounded-t-3xl sm:rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.2)] p-6 w-full max-w-md border-t sm:border border-white/60 dark:border-gray-700/50 max-h-[90dvh] overflow-y-auto"
      >
        <div className="w-12 h-1.5 bg-gray-400/30 dark:bg-gray-600/50 rounded-full mx-auto mb-6 sm:hidden" />
        
        <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Редактировать</h3>
        
        <div className="flex flex-col gap-4 w-full">
          <div className="w-full">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Название</label>
            <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Что нужно сделать?" className="w-full" />
          </div>

          <div className="w-full">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Описание</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Детали, ссылки, заметки..."
              className="w-full px-4 py-3 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-white/50 dark:border-gray-700/50 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 text-gray-900 dark:text-gray-100 resize-none h-24 text-sm"
            />
          </div>
          
          <div className="grid grid-cols-2 gap-3 w-full">
            <div className="w-full">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Дата</label>
              <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="w-full" />
            </div>
            <div className="w-full">
              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 block">Время</label>
              <Input type="time" value={dueTime} onChange={(e) => setDueTime(e.target.value)} className="w-full" />
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-8">
          <Button variant="ghost" onClick={onClose} className="flex-1 bg-white/30 dark:bg-gray-800/30 backdrop-blur-sm">Отмена</Button>
          <Button onClick={handleSave} className="flex-1">Сохранить</Button>
        </div>
      </motion.div>
    </div>,
    document.body
  );
}