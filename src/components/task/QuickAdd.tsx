import { format } from 'date-fns';
import { ru } from 'date-fns/locale';
import { useRef, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { parseInput } from '../../services/parser';
import { useTasksStore } from '../../store/tasksStore';
import type { Priority } from '../../types';

const PRIORITY_COLORS: Record<Priority, string> = {
  low: 'bg-emerald-500/90 shadow-emerald-500/30', medium: 'bg-amber-500/90 shadow-amber-500/30', high: 'bg-red-500/90 shadow-red-500/30',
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
    <div className="flex flex-col bg-white/60 dark:bg-gray-800/60 backdrop-blur-xl rounded-2xl shadow-[0_4px_20px_rgba(0,0,0,0.05)] border border-white/50 dark:border-gray-700/50 overflow-hidden transition-all duration-300 focus-within:ring-2 focus-within:ring-indigo-500/30 w-full">
      
      <div className="flex items-center w-full px-3 pt-2 pb-1 sm:px-4 sm:pt-1.5 sm:pl-4">
        <span className="text-indigo-500 font-bold mr-2 text-lg hidden sm:block">+</span>
        <input
          ref={inputRef}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Например: Важные дела в 9:50-15:20 в пятницу #на_деловом"
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          className="flex-1 min-w-0 w-full py-2 bg-transparent border-none outline-none text-base placeholder-gray-500 dark:placeholder-gray-400"
        />
      </div>
      
      <div className="flex items-center justify-between w-full px-3 pb-2 sm:px-4 sm:pb-1.5">
        <button 
          onClick={() => setShowDetails(!showDetails)} 
          className={`text-xs font-semibold px-2 py-1 rounded-lg transition-colors backdrop-blur-sm ${showDetails ? 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' : 'text-gray-500 hover:text-indigo-500'}`}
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
              className="w-[70px] px-2 py-1.5 text-xs font-medium bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm border border-white/50 dark:border-gray-700/50 rounded-lg outline-none cursor-pointer text-center text-gray-700 dark:text-gray-300"
            />
          </div>

          <button
            onClick={() => setPriority(p => p === 'medium' ? 'high' : p === 'high' ? 'low' : 'medium')}
            className={`w-7 h-7 rounded-full ${PRIORITY_COLORS[priority]} text-white flex items-center justify-center font-bold text-[10px] shadow-md hover:scale-110 active:scale-95 transition-all flex-shrink-0`}
          >
            {PRIORITY_LABELS[priority]}
          </button>

          <button 
            onClick={handleAdd} 
            className="bg-indigo-600/90 hover:bg-indigo-700 backdrop-blur-md active:scale-95 text-white px-4 py-1.5 rounded-lg font-bold text-xs transition-all shadow-md flex-shrink-0"
          >
            ОК
          </button>
        </div>
      </div>

      {hasParsedData && (
        <div className="px-4 pb-2 flex flex-wrap gap-1.5 items-center animate-in border-t border-white/30 dark:border-gray-700/30 pt-2 bg-white/30 dark:bg-black/10">
          <span className="text-[10px] uppercase font-bold text-gray-500 mr-1">Распознано:</span>
          {parsedPreview.dueDate && <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">📅 {format(new Date(parsedPreview.dueDate), 'd MMM', { locale: ru })}</span>}
          {parsedPreview.dueTime && <span className="text-[10px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded">⏰ {parsedPreview.dueTime}</span>}
          {parsedPreview.tags.map(tag => <span key={tag} className="text-[10px] font-semibold text-purple-600 dark:text-purple-400 bg-purple-500/10 px-1.5 py-0.5 rounded">#{tag}</span>)}
        </div>
      )}

      {showDetails && (
        <div className="px-3 pb-2 pt-2 border-t border-white/30 dark:border-gray-700/30 bg-white/30 dark:bg-black/10 animate-in">
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Детали, ссылки, заметки..."
            className="w-full p-2 bg-transparent border-none outline-none text-sm text-gray-700 dark:text-gray-300 resize-none h-14 placeholder-gray-500"
          />
        </div>
      )}
    </div>
  );
}