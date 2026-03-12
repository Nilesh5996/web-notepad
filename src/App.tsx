import { useState, useEffect, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Editor } from './components/Editor';
import { Toolbar } from './components/Toolbar';
import { Modal } from './components/Modal';
import { useNotes } from './hooks/useNotes';
import { useDarkMode } from './hooks/useDarkMode';

export default function App() {
  const { notes, addNote, updateNote, deleteNote } = useNotes();
  const { isDark, setIsDark } = useDarkMode();
  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const activeNote = notes.find((n) => n.id === activeNoteId) || null;

  useEffect(() => {
    // Select the first note if none is selected and notes exist
    if (!activeNoteId && notes.length > 0) {
      setActiveNoteId(notes[0].id);
    }
  }, [notes, activeNoteId]);

  const handleNewNote = useCallback(() => {
    const newNote = addNote({ title: '', content: '' });
    setActiveNoteId(newNote.id);
  }, [addNote]);

  const handleDownload = () => {
    if (!activeNote) return;
    
    const element = document.createElement('a');
    const file = new Blob([activeNote.content], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${activeNote.title || 'Untitled'}.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDelete = () => {
    if (activeNoteId) {
      deleteNote(activeNoteId);
      setActiveNoteId(null);
    }
  };

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ctrl+S or Cmd+S to save (prevent default browser save)
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        // Auto-save is already happening via state, but we can show a toast here if we want
        console.log('Saved');
      }
      // Ctrl+N or Cmd+N for new note
      if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        handleNewNote();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNewNote]);

  return (
    <div className="flex flex-col h-screen w-full bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100 font-sans overflow-hidden">
      <Toolbar
        activeNote={activeNote}
        isDark={isDark}
        onToggleTheme={() => setIsDark(!isDark)}
        onSave={() => console.log('Auto-saved')} // Auto-save is handled by state updates
        onDownload={handleDownload}
        onDelete={() => setIsDeleteModalOpen(true)}
        onNewNote={handleNewNote}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          notes={notes}
          activeNoteId={activeNoteId}
          onSelectNote={setActiveNoteId}
          onNewNote={handleNewNote}
          onDeleteNote={(id) => {
            setActiveNoteId(id);
            setIsDeleteModalOpen(true);
          }}
        />
        
        <Editor
          note={activeNote}
          onUpdateNote={updateNote}
        />
      </div>

      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDelete}
        title="Delete Note"
        message={`Are you sure you want to delete "${activeNote?.title || 'Untitled'}"? This action cannot be undone.`}
      />
    </div>
  );
}
