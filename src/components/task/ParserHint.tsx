import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';

export function ParserHint() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative flex items-center">
      {/* Кнопка-иконка */}
      <button
        type="button"
        onMouseEnter={() => setIsOpen(true)}
        onMouseLeave={() => setIsOpen(false)}
        onClick={() => setIsOpen(!isOpen)} // Для мобильных (тап)
        className="w-6 h-6 rounded-full flex items-center justify-center text-gray-400 hover:text-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 16v-4m0-4h.01" />
        </svg>
      </button>

      {/* Всплывающее окно */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-8 right-0 w-64 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 z-50"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
          >
            <h4 className="text-sm font-bold text-gray-900 dark:text-white mb-2">Магия быстрого ввода</h4>
            <ul className="text-xs text-gray-600 dark:text-gray-300 space-y-2">
              <li className="flex justify-between items-center">
                <span className="text-gray-400">Дата</span>
                <code className="bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-indigo-500">завтра, сегодня, DD:MM:YY</code>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-gray-400">Время</span>
                <code className="bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-indigo-500">в 15:00 и тд</code>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-gray-400">Теги</span>
                <code className="bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-indigo-500">#работа</code>
              </li>
              <li className="flex justify-between items-center">
                <span className="text-gray-400">Приоритет</span>
                <code className="bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-indigo-500">круглая кнопка справа</code>
              </li>
            </ul>
            <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700">
              <p className="text-[10px] text-gray-400">Пример: <br/><span className="text-gray-600 dark:text-gray-300 italic">"завтра в 10:00 сдать отчет #работа"</span></p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}