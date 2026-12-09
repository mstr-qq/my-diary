import { useState, useRef, useEffect } from 'react';
import { useTasksStore } from '../store/tasksStore';
import { format, addDays, isToday, isTomorrow } from 'date-fns';
import { ru } from 'date-fns/locale';
import { sortTasks } from '../utils/tasks';
import { TaskItem } from '../components/task/TaskItem';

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

  return (
    <div className="flex flex-col h-full">
      <div 
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide h-full pb-4"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {days.map((day) => {
          const dateStr = format(day, 'yyyy-MM-dd');
          const todayFlag = isToday(day);
          const sortedDayTasks = sortTasks(tasks.filter((t) => t.dueDate === dateStr));
          const doneCount = sortedDayTasks.filter(t => t.status === 'done').length;

          let dayLabel = format(day, 'EEEE', { locale: ru });
          if (isToday(day)) dayLabel = 'Сегодня';
          if (isTomorrow(day)) dayLabel = 'Завтра';

          return (
            <div key={dateStr} className="w-full h-full flex-shrink-0 snap-center px-1">
              {/* Стеклянная карточка */}
              <div className={`h-full flex flex-col bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-3xl shadow-[0_8px_32px_rgba(0,0,0,0.05)] border border-white/50 dark:border-gray-700/50 overflow-hidden ${todayFlag ? 'ring-2 ring-indigo-500/20' : ''}`}>
                
                <div className={`p-5 shrink-0 border-b border-white/40 dark:border-gray-700/40 ${todayFlag ? 'bg-gradient-to-br from-indigo-100/50 to-purple-100/50 dark:from-indigo-900/30 dark:to-purple-900/30' : 'bg-transparent'}`}>
                  <div className="flex justify-between items-end">
                    <div>
                      <p className={`text-xs font-bold uppercase tracking-wider ${todayFlag ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500'}`}>{dayLabel}</p>
                      <h2 className="text-3xl font-black text-gray-900 dark:text-white mt-1">{format(day, 'd MMMM', { locale: ru })}</h2>
                    </div>
                    <div className="text-right flex flex-col items-end">
                      <span className="text-[10px] uppercase font-bold text-gray-400 mb-1">Выполнено</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-gray-700 dark:text-gray-300">{doneCount}/{sortedDayTasks.length}</span>
                        <div className="w-10 h-1.5 bg-gray-300/50 dark:bg-gray-700/50 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${sortedDayTasks.length === 0 ? 0 : (doneCount / sortedDayTasks.length) * 100}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Внутренний скролл для задач */}
                <div className="flex-1 p-4 overflow-y-auto">
                  {sortedDayTasks.length > 0 ? (
                    <div className="flex flex-col gap-2">
                      {sortedDayTasks.map((task, idx) => <TaskItem key={task.id} task={task} index={idx} />)}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full text-gray-400">
                      <span className="text-4xl mb-3 opacity-50">☕</span>
                      <p className="text-sm font-medium">Свободный день</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center items-center gap-2 py-3 shrink-0">
        {days.map((_, idx) => (
          <div key={idx} className={`h-1.5 rounded-full transition-all duration-300 ${idx === currentIndex ? 'w-6 bg-indigo-600' : 'w-1.5 bg-gray-300 dark:bg-gray-700'}`} />
        ))}
      </div>
    </div>
  );
}