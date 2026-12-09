import { useUiStore } from '../../store/uiStore';
import { addDays, format, isToday } from 'date-fns';
import { ru } from 'date-fns/locale';
import { useRef, useEffect } from 'react';

export function WeekSlider() {
  const { selectedDate, setSelectedDate } = useUiStore();
  const today = new Date();
  // Генерируем 14 дней для запаса
  const days = Array.from({ length: 14 }, (_, i) => addDays(today, i));
  const scrollRef = useRef<HTMLDivElement>(null);

  // Автоскролл к выбранному дню при загрузке
  useEffect(() => {
    if (scrollRef.current) {
      const activeEl = scrollRef.current.querySelector('[data-active="true"]');
      if (activeEl) {
        activeEl.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [selectedDate]);

  return (
    <div 
      ref={scrollRef}
      className="flex gap-3 overflow-x-auto pb-4 pt-2 px-1 snap-x snap-mandatory scrollbar-hide"
      style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
    >
      {days.map((day) => {
        const dateStr = format(day, 'yyyy-MM-dd');
        const isSelected = selectedDate === dateStr;
        const todayFlag = isToday(day);

        return (
          <button
            key={dateStr}
            onClick={() => setSelectedDate(dateStr)}
            data-active={isSelected}
            className={`
              snap-center flex flex-col items-center justify-center min-w-[72px] py-3 rounded-2xl transition-all duration-300
              ${isSelected 
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 scale-105' 
                : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}
            `}
          >
            <span className={`text-[11px] uppercase font-bold tracking-wider ${isSelected ? 'text-indigo-100' : 'text-gray-400'}`}>
              {format(day, 'EEEEEE', { locale: ru })}
            </span>
            <span className="text-xl font-bold mt-1">
              {format(day, 'd')}
            </span>
            {todayFlag && (
              <div className={`w-1.5 h-1.5 rounded-full mt-1.5 ${isSelected ? 'bg-white' : 'bg-indigo-600'}`} />
            )}
          </button>
        );
      })}
    </div>
  );
}