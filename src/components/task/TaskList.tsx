import { motion } from 'framer-motion';
import { useTasksStore } from '../../store/tasksStore';
import { TaskItem } from './TaskItem';
import type { Task } from '../../types';

export function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return (
      <div className="animate-in text-center text-gray-500 dark:text-gray-400 mt-10 p-10 bg-white/50 dark:bg-gray-800/50 rounded-2xl border-2 border-dashed border-gray-200 dark:border-gray-700">
        Здесь пока пусто ✨
        <br />
        <span className="text-sm opacity-70">Добавьте первую задачу выше</span>
      </div>
    );
  }

  return (
    <motion.ul className="flex flex-col gap-3 list-none">
      {tasks.map((task, index) => (
        <TaskItem key={task.id} task={task} index={index} />
      ))}
    </motion.ul>
  );
}