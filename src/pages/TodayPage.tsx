import { useState, useRef, useEffect } from 'react';
import { useTasksStore } from '../store/tasksStore';
import { format, addDays, isToday, isTomorrow } from 'date-fns';
import { ru } from 'date-fns/locale';
import { sortTasks } from '../utils/tasks';
import { TaskItem } from '../components/task/TaskItem';
import { Card } from '../components/ui/Card';

export default function TodayPage() {
  const tasks = useTasksStore((state) => state.tasks);
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const days = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollPosition = scrollRef.current.scrollLeft;
      const cardWidth = scrollRef.current.offsetWidth;
      const newIndex = Math.round(scrollPosition / cardWidth);
      if (newIndex !== currentIndex) setCurrentIndex(newIndex);
    }
  };

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="flex flex-col h-[calc(100vh-200px)]">
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide h-full"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {days.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const todayFlag = isToday(day);

          const dayTasks = tasks.filter((t) => t.dueDate === dateStr);
          const sortedDayTasks = sortTasks(dayTasks);
          const doneCount = sortedDayTasks.filter(t => t.status === 'done').length;

          let dayLabel = format(day, 'EEEE', { locale: ru });
          if (isToday(day)) dayLabel = 'Сегодня';
          if (isTomorrow(day)) dayLabel = 'Завтра';

          return (
            <div key={dateStr} className="w-full flex-shrink-0 snap-center px-1">
              <Card className={`h-full flex flex-col shadow-xl border-0 overflow-hidden ${todayFlag ? 'ring-2 ring-indigo-500/20' : ''}`}>
                
                {/* Шапка карточки */}
                <div className={`p-5 sm:p-6 border-b ${todayFlag ? 'bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20' : 'bg-gray-50/50 dark:bg-gray-800/50'}`}>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className={`text-xs sm:text-sm font-bold uppercase tracking-wider ${todayFlag ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500'}`}>
                        {dayLabel}
                      </p>
                      <h2 className="text-3xl sm:text-4xl font-black text-gray-900 dark:text-white mt-1">
                        {format(day, 'd MMMM', { locale: ru })}
                      </h2>
                    </div>
                    
                    {/* Прогресс */}
                    <div className="text-right flex flex-col items-end">
                      <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">Выполнено</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">
                          {doneCount} / {sortedDayTasks.length}
                        </span>
                        <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-indigo-500 rounded-full transition-all duration-500"
                            style={{ width: `${sortedDayTasks.length === 0 ? 0 : (doneCount / sortedDayTasks.length) * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Список задач */}
                <div className="flex-1 p-4 overflow-y-auto">
                  {sortedDayTasks.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      {sortedDayTasks.map((task, idx) => (
                        <TaskItem key={task.id} task={task} index={idx} />
                      ))}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                      <span className="text-4xl mb-3">☕</span>
                      <p className="text-sm font-medium">Свободный день</p>
                    </div>
                  )}
                </div>
              </Card>
            </div>
          );
        })}
      </div>

      {/* Прогресс-бар из 7 элементов */}
      <div className="flex justify-center items-center gap-2 mt-4 pb-4">
        {days.map((_, idx) => (
          <div 
            key={idx}
            className={`
              h-1.5 rounded-full transition-all duration-300
              ${idx === currentIndex ? 'w-6 bg-indigo-600' : 'w-1.5 bg-gray-300 dark:bg-gray-700'}
            `}
          />
        ))}
      </div>
    </div>
  );
}