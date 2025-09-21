import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export interface Note {
  id: number;
  title: string;
  content: string;
}

const DefaultNotes: Note[] = [
  {
    id: 1,
    title: "First Note",
    content: "This is the content of the first note.",
  },
  {
    id: 2,
    title: "Second Note",
    content: "This is the content of the second note.",
  },
];

interface NotesState {
  notes: Note[];
  addNote: (note: Note) => void;
  removeNote: (id: number) => void;
  updateNote: (id: number, updatedNote: Note) => void;
  clearAllNotes: () => void; // সব নোট মুছে ফেলতে
}

export const useNotesStore = create<NotesState>()(
  persist(
    (set) => ({
      notes: DefaultNotes,

      // নতুন নোট যোগ করা
      addNote: (note) =>
        set((state) => ({
          notes: [...state.notes, note],
        })),

      // নোট ডিলিট করা
      removeNote: (id) =>
        set((state) => ({
          notes: state.notes.filter((note) => note.id !== id),
        })),

      // নোট আপডেট করা
      updateNote: (id, updatedNote) =>
        set((state) => ({
          notes: state.notes.map((note) =>
            note.id === id ? updatedNote : note
          ),
        })),

      // সব নোট ডিলিট
      clearAllNotes: () => set({ notes: [] }),
    }),
    {
      name: "notes-storage", // AsyncStorage key
      storage: createJSONStorage(() => AsyncStorage), // AsyncStorage এর সাথে কাজ করবে
    }
  )
);
