import { useState, useRef } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useTasksStore } from '../../store/tasksStore';
import { parseInput } from '../../services/parser';
import type { Priority } from '../../types';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

const PRIORITY_COLORS: Record<Priority, string> = {
  low: 'bg-emerald-500', medium: 'bg-amber-500', high: 'bg-red-500',
};
const PRIORITY_LABELS: Record<Priority, string> = { low: 'Н', medium: 'С', high: 'В' };

export function QuickAdd() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [showDetails, setShowDetails] = useState(false);
  const [priority, setPriority] = useState<Priority>('medium');
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  
  const inputRef = useRef<HTMLInputElement>(null);
  const addTask = useTasksStore((state) => state.addTask);

  const parsedPreview = parseInput(title);
  const hasParsedData = parsedPreview.dueDate || parsedPreview.dueTime || parsedPreview.tags.length > 0;

  const handleAdd = () => {
    if (!title.trim()) return;
    const parsed = parseInput(title);
    if (!parsed.title) return alert('Введите текст задачи');

    addTask({
      title: parsed.title,
      description: description.trim() || undefined,
      tags: parsed.tags,
      priority: parsed.priority || priority,
      dueDate: selectedDate ? format(selectedDate, 'yyyy-MM-dd') : parsed.dueDate,
      dueTime: parsed.dueTime,
    });
    
    setTitle('');
    setDescription('');
    setShowDetails(false);
    setSelectedDate(null);
    inputRef.current?.focus();
  };

  return (
    <div className="flex flex-col bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl rounded-2xl shadow-sm border border-gray-200/60 dark:border-gray-700/60 overflow-hidden transition-all duration-300 focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-500/50 w-full">
      
      {/* Верхняя строка: Инпут */}
      <div className="flex items-center w-full px-3 pt-2 pb-1 sm:px-4 sm:pt-1.5 sm:pl-4">
        <span className="text-indigo-500 font-bold mr-2 text-lg hidden sm:block">+</span>
        <input
          ref={inputRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Например: Пары 9:50-15:20 в пятницу #учеба"
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          className="flex-1 min-w-0 w-full py-2 bg-transparent border-none outline-none text-base placeholder-gray-400 dark:placeholder-gray-500"
        />
      </div>
      
      {/* Нижняя строка: Кнопки */}
      <div className="flex items-center justify-between w-full px-3 pb-2 sm:px-4 sm:pb-1.5">
        <button 
          onClick={() => setShowDetails(!showDetails)} 
          className={`text-xs font-semibold px-2 py-1 rounded-lg transition-colors ${showDetails ? 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30' : 'text-gray-500 hover:text-indigo-500'}`}
        >
          {showDetails ? '- Скрыть' : '+ Детали'}
        </button>

        <div className="flex items-center gap-2">
          <div className="relative flex items-center">
            <DatePicker
              selected={selectedDate}
              onChange={(date: Date | null) => setSelectedDate(date)}
              dateFormat="dd.MM.yy"
              placeholderText="Дата"
              portalId="root"
              popperPlacement="bottom-end"
              className="w-[70px] px-2 py-1.5 text-xs font-medium bg-gray-100 dark:bg-gray-700 rounded-lg outline-none cursor-pointer border-none text-center text-gray-700 dark:text-gray-300"
            />
          </div>

          <button
            onClick={() => setPriority(p => p === 'medium' ? 'high' : p === 'high' ? 'low' : 'medium')}
            className={`w-7 h-7 rounded-full ${PRIORITY_COLORS[priority]} text-white flex items-center justify-center font-bold text-[10px] shadow-sm hover:scale-110 active:scale-95 transition-all flex-shrink-0`}
          >
            {PRIORITY_LABELS[priority]}
          </button>

          <button 
            onClick={handleAdd} 
            className="bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white px-4 py-1.5 rounded-lg font-bold text-xs transition-all shadow-sm flex-shrink-0"
          >
            ОК
          </button>
        </div>
      </div>

      {/* Живой предпросмотр */}
      {hasParsedData && (
        <div className="px-4 pb-2 flex flex-wrap gap-1.5 items-center animate-in border-t border-gray-100 dark:border-gray-700/50 pt-2">
          <span className="text-[10px] uppercase font-bold text-gray-400 mr-1">Распознано:</span>
          {parsedPreview.dueDate && (
            <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-1.5 py-0.5 rounded">
              📅 {format(new Date(parsedPreview.dueDate), 'd MMM', { locale: ru })}
            </span>
          )}
          {parsedPreview.dueTime && (
            <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30 px-1.5 py-0.5 rounded">
              ⏰ {parsedPreview.dueTime}
            </span>
          )}
          {parsedPreview.tags.map(tag => (
            <span key={tag} className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30 px-1.5 py-0.5 rounded">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {showDetails && (
        <div className="px-3 pb-2 pt-2 border-t border-gray-100 dark:border-gray-700/50 bg-gray-50/50 dark:bg-gray-800/30 animate-in">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Детали, ссылки, заметки..."
            className="w-full p-2 bg-transparent border-none outline-none text-sm text-gray-700 dark:text-gray-300 resize-none h-14"
          />
        </div>
      )}
    </div>
  );
}