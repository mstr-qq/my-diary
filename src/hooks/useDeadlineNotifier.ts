import { useEffect } from 'react';
import { useTasksStore } from '../store/tasksStore';
import { showNotification } from '../services/notifications';

export function useDeadlineNotifier() {
  const tasks = useTasksStore((state) => state.tasks);

  useEffect(() => {
    // Запускаем интервал каждые 60 секунд
    const interval = setInterval(() => {
      const now = new Date();
      const today = now.toISOString().split('T')[0];
      
      // Достаем список ID, о которых уже уведомили
      const notifiedIds = JSON.parse(sessionStorage.getItem('notified_tasks') || '[]');

      tasks.forEach((task) => {
        // Нас интересуют только активные задачи с датой (сегодня) и временем
        if (
          task.status === 'done' || 
          !task.dueDate || 
          task.dueDate !== today || 
          !task.dueTime
        ) return;

        // Парсим время задачи в объект Date
        const [hours, minutes] = task.dueTime.split(':').map(Number);
        const taskDate = new Date();
        taskDate.setHours(hours, minutes, 0, 0);

        // Разница в минутах между сейчас и задачей
        const diffInMinutes = (taskDate.getTime() - now.getTime()) / 1000 / 60;

        // Если до задачи осталось от 0 до 15 минут, и мы еще не уведомляли
        if (diffInMinutes > 0 && diffInMinutes <= 15 && !notifiedIds.includes(task.id)) {
          showNotification(
            'Скоро дедлайн! ⏰',
            `Задача: "${task.title}" начнется через ${Math.round(diffInMinutes)} мин.`
          );
          
          // Запоминаем, что уведомили
          notifiedIds.push(task.id);
          sessionStorage.setItem('notified_tasks', JSON.stringify(notifiedIds));
        }
      });
    }, 60000); // Проверка раз в минуту

    return () => clearInterval(interval);
  }, [tasks]);
}