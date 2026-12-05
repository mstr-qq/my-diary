import { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { parseInput } from '../../services/parser';
import { useTasksStore } from '../../store/tasksStore';
import type { Priority } from '../../types';
import { ParserHint } from './ParserHint'; // Импорт подсказки

const PRIORITY_COLORS: Record<Priority, string> = {
  low: 'bg-emerald-500 shadow-emerald-500/40',
  medium: 'bg-amber-500 shadow-amber-500/40',
  high: 'bg-red-500 shadow-red-500/40',
};

const PRIORITY_LABELS: Record<Priority, string> = {
  low: 'Н',
  medium: 'С',
  high: 'В',
};

export function QuickAdd() {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const addTask = useTasksStore((state) => state.addTask);

  const handleAdd = () => {
    if (!title.trim()) return;
    
    const parsed = parseInput(title);
    if (!parsed.title) return alert('Введите текст задачи');

    // Если дата выбрана в календаре — приоритет отдаем ей
    const finalDate = selectedDate 
      ? selectedDate.toISOString().split('T')[0] 
      : parsed.dueDate;

    addTask({
      title: parsed.title,
      tags: parsed.tags,
      priority: parsed.priority || priority,
      dueDate: finalDate,
      dueTime: parsed.dueTime,
    });
    
    // Сбрасываем форму
    setTitle('');
    setSelectedDate(null);
  };

  const cyclePriority = () => {
    setPriority((p) => (p === 'medium' ? 'high' : p === 'high' ? 'low' : 'medium'));
  };

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 sm:p-1.5 sm:pl-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl rounded-2xl shadow-sm border border-gray-200/50 dark:border-gray-700/50 transition-all hover:shadow-md relative z-20">
      
      {/* Текстовый инпут */}
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Что нужно сделать?"
        onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
        className="flex-1 py-2.5 px-3 sm:px-0 bg-transparent border-none outline-none text-base placeholder-gray-400 dark:placeholder-gray-500 min-w-0"
      />
      
      {/* Блок с настройками (подсказка, календарь, приоритет, кнопка) */}
      <div className="flex items-center gap-2 justify-end sm:justify-start relative">
        
        {/* Иконка с подсказкой */}
        <ParserHint />

        {/* Календарь */}
        <div className="relative flex items-center">
          <DatePicker
            selected={selectedDate}
            onChange={(date: Date | null) => setSelectedDate(date)}
            dateFormat="dd.MM.yyyy"
            placeholderText="Дата"
            portalId="root"
            popperPlacement="bottom-end"
            className="w-24 sm:w-28 px-2 py-2 sm:py-1.5 text-sm bg-gray-100 dark:bg-gray-700 rounded-lg outline-none cursor-pointer border-none text-gray-700 dark:text-gray-200 text-center focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Кнопка приоритета */}
        <button
          type="button"
          onClick={cyclePriority}
          title={`Приоритет: ${priority}`}
          className={`w-9 h-9 rounded-full ${PRIORITY_COLORS[priority]} text-white flex items-center justify-center font-bold text-sm shadow-lg hover:scale-110 active:scale-95 transition-all flex-shrink-0`}
        >
          {PRIORITY_LABELS[priority]}
        </button>

        {/* Кнопка Добавить */}
        <button 
          type="button"
          onClick={handleAdd} 
          className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm shadow-indigo-600/30 flex-shrink-0"
        >
          <span className="hidden sm:inline">Добавить</span>
          <span className="sm:hidden">+</span>
        </button>
      </div>
    </div>
  );
}