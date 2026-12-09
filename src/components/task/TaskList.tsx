import { motion } from 'framer-motion';
import { TaskItem } from './TaskItem';
import type { Task } from '../../types';

export function TaskList({ tasks }: { tasks: Task[] }) {
  if (tasks.length === 0) {
    return (
      <div className="animate-in text-center text-gray-500 dark:text-gray-400 mt-6 p-8 bg-white/30 dark:bg-gray-800/30 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700">
        Здесь пока пусто ✨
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