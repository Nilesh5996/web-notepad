import { useState, useEffect, useCallback } from 'react';
import { Note } from '../types';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>(() => {
    const saved = localStorage.getItem('web-notepad-notes');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  const addNote = useCallback((note: Omit<Note, 'id' | 'createdDate' | 'updatedDate'>) => {
    const newNote: Note = {
      ...note,
      id: crypto.randomUUID(),
      createdDate: new Date().toISOString(),
      updatedDate: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
    return newNote;
  }, []);

  const updateNote = useCallback((id: string, updates: Partial<Omit<Note, 'id' | 'createdDate' | 'updatedDate'>>) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...updates, updatedDate: new Date().toISOString() } : n
      )
    );
  }, []);

  const deleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  useEffect(() => {
    localStorage.setItem('web-notepad-notes', JSON.stringify(notes));
  }, [notes]);

  return { notes, addNote, updateNote, deleteNote };
}
