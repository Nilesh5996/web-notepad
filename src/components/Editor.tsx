import { Note } from '../types';
import { useState, useEffect, useRef, ChangeEvent } from 'react';

interface EditorProps {
  note: Note | null;
  onUpdateNote: (id: string, updates: Partial<Omit<Note, 'id' | 'createdDate' | 'updatedDate'>>) => void;
}

export function Editor({ note, onUpdateNote }: EditorProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (note) {
      setTitle(note.title);
      setContent(note.content);
    } else {
      setTitle('');
      setContent('');
    }
  }, [note?.id]);

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
    if (note) {
      onUpdateNote(note.id, { title: e.target.value });
    }
  };

  const handleContentChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    if (note) {
      onUpdateNote(note.id, { content: e.target.value });
    }
  };

  if (!note) {
    return (
      <div className="flex-1 flex items-center justify-center bg-white dark:bg-gray-950 text-gray-400 dark:text-gray-600">
        <div className="text-center">
          <div className="mb-4">
            <svg className="w-16 h-16 mx-auto text-gray-300 dark:text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-lg font-medium">No note selected</p>
          <p className="text-sm mt-1">Select a note from the sidebar or create a new one.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-gray-950">
      <div className="px-8 pt-8 pb-4 border-b border-gray-100 dark:border-gray-800/50">
        <input
          type="text"
          value={title}
          onChange={handleTitleChange}
          placeholder="Note Title"
          className="w-full text-3xl font-bold bg-transparent border-none focus:outline-none focus:ring-0 text-gray-900 dark:text-gray-100 placeholder-gray-300 dark:placeholder-gray-700"
        />
        <div className="flex items-center gap-4 mt-2 text-xs text-gray-400 dark:text-gray-500">
          <span>Created: {new Date(note.createdDate).toLocaleString()}</span>
          <span>Last modified: {new Date(note.updatedDate).toLocaleString()}</span>
        </div>
      </div>
      <div className="flex-1 p-8 overflow-hidden">
        <textarea
          ref={textareaRef}
          value={content}
          onChange={handleContentChange}
          placeholder="Start typing your note here..."
          className="w-full h-full resize-none bg-transparent border-none focus:outline-none focus:ring-0 text-gray-800 dark:text-gray-300 text-base leading-relaxed placeholder-gray-300 dark:placeholder-gray-700 font-sans"
          spellCheck="false"
        />
      </div>
    </div>
  );
}
