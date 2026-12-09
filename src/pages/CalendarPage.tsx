import { useState } from 'react';
import { useTasksStore } from '../store/tasksStore';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay } from 'date-fns';
import { ru } from 'date-fns/locale';
import { DayModal } from '../components/task/DayModal';
import { Button } from '../components/ui/Button';

export default function CalendarPage() {
  const tasks = useTasksStore((state) => state.tasks);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const rows = [];
  let days = [];
  let day = startDate;

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      const cloneDay = day;
      const dateStr = format(cloneDay, 'yyyy-MM-dd');
      const dayTasks = tasks.filter((t) => t.dueDate === dateStr);

      days.push(
        <div
          key={cloneDay.toISOString()}
          onClick={() => setSelectedDay(cloneDay)}
          className={`
            min-h-[80px] sm:min-h-[110px] p-1.5 sm:p-2 border border-white/40 dark:border-gray-800/50 
            flex flex-col cursor-pointer transition-all hover:bg-white/40 dark:hover:bg-gray-800/40 overflow-hidden w-full backdrop-blur-sm
            ${!isSameMonth(cloneDay, monthStart) ? 'bg-gray-50/30 dark:bg-gray-900/20 text-gray-400' : 'bg-white/50 dark:bg-gray-900/50'}
          `}
        >
          <span className={`text-xs sm:text-sm font-semibold mb-1 flex-shrink-0 ${isSameDay(cloneDay, new Date()) ? 'bg-indigo-600 text-white w-5 h-5 flex items-center justify-center rounded-full' : ''}`}>
            {format(cloneDay, 'd')}
          </span>
          
          <div className="flex flex-col gap-0.5 overflow-hidden w-full">
            {dayTasks.slice(0, 2).map(t => {
              const shortTime = t.dueTime ? t.dueTime.split('-')[0].slice(0, 5) : null;
              return (
                <div key={t.id} className="text-[9px] sm:text-[10px] truncate px-1 py-0.5 rounded bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 font-medium w-full">
                  {shortTime && <span className="font-bold mr-0.5">{shortTime}</span>}{t.title}
                </div>
              );
            })}
            {dayTasks.length > 2 && <div className="text-[9px] text-gray-500 pl-1 font-medium">+{dayTasks.length - 2} еще</div>}
          </div>
        </div>
      );
      day = addDays(day, 1);
    }
    rows.push(<div className="grid grid-cols-7 w-full" key={day.toISOString()}>{days}</div>);
    days = [];
  }

  return (
    <div className="flex flex-col gap-3 h-full pb-4">
      <div className="flex items-center justify-between bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl p-2 sm:p-3 rounded-2xl shadow-sm border border-white/50 dark:border-gray-700/50 shrink-0">
        <Button variant="ghost" onClick={() => setCurrentMonth(addDays(monthStart, -1))}>←</Button>
        <h2 className="text-sm sm:text-lg font-bold capitalize text-gray-900 dark:text-white">
          {format(currentMonth, 'LLLL yyyy', { locale: ru })}
        </h2>
        <Button variant="ghost" onClick={() => setCurrentMonth(addDays(monthEnd, 1))}>→</Button>
      </div>

      <div className="grid grid-cols-7 text-center text-[10px] sm:text-xs font-bold text-gray-500 uppercase tracking-wider shrink-0">
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(d => <div key={d} className="w-full truncate">{d}</div>)}
      </div>

      {/* Обертка с внутренним скроллом для календаря */}
      <div className="flex-1 overflow-y-auto rounded-2xl border border-white/50 dark:border-gray-800/50 shadow-sm bg-white/30 dark:bg-gray-900/30 backdrop-blur-md">
        {rows}
      </div>

      {selectedDay && (
        <DayModal 
          date={selectedDay} 
          tasks={tasks.filter(t => t.dueDate === format(selectedDay, 'yyyy-MM-dd'))}
          onClose={() => setSelectedDay(null)} 
        />
      )}
    </div>
  );
}