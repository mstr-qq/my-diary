import { useNotesStore } from '../../store/notesStore';

export function DailyNote({ date }: { date: string }) {
  const { notes, setNote } = useNotesStore();
  const currentNote = notes[date] || '';

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md p-5 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 mt-8">
      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
        Заметка на день
      </h3>
      <textarea
        value={currentNote}
        onChange={(e) => setNote(date, e.target.value)}
        placeholder="О чем вы думаете сегодня?"
        className="w-full h-32 p-3 bg-gray-50 dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none text-gray-900 dark:text-gray-100 text-sm transition-all"
      />
    </div>
  );
}
