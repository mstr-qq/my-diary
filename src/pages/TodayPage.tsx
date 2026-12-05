import { useTasksStore } from '../store/tasksStore';
import { useUiStore } from '../store/uiStore';
import { TaskList } from '../components/task/TaskList';

export default function TodayPage() {
  const tasks = useTasksStore((state) => state.tasks);
  const searchQuery = useUiStore((state) => state.searchQuery);
  
  const today = new Date().toISOString().split('T')[0];
  
  const filteredTasks = tasks.filter((t) => {
    // 1. Фильтр по дате (сегодня или просроченные)
    const isTodayOrOverdue = t.dueDate === today || (t.dueDate && t.dueDate < today);
    if (!isTodayOrOverdue) return false;

    // 2. Фильтр по поиску
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchTitle = t.title.toLowerCase().includes(query);
      const matchTags = t.tags.some(tag => tag.toLowerCase().includes(query));
      if (!matchTitle && !matchTags) return false;
    }
    
    return true;
  });

  return (
    <div>
      <h2 className="text-lg font-semibold text-gray-500 dark:text-gray-400 mb-4 tracking-tight">
        Сегодня
      </h2>
      <TaskList tasks={filteredTasks} />
    </div>
  );
}