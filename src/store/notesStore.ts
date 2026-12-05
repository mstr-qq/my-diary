import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Note } from '../types';

interface NotesState {
  notes: Record<string, string>; // Храним заметку как { "2026-12-31": "Текст заметки" }
  setNote: (date: string, content: string) => void;
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set) => ({
      notes: {},
      setNote: (date, content) => set((state) => ({
        notes: { ...state.notes, [date]: content }
      })),
    }),
    { name: 'diary-notes' }
  )
);