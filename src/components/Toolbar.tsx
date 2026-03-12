import { Save, Download, Trash2, Moon, Sun, FileText, Plus } from 'lucide-react';
import { Note } from '../types';

interface ToolbarProps {
  activeNote: Note | null;
  isDark: boolean;
  onToggleTheme: () => void;
  onSave: () => void;
  onDownload: () => void;
  onDelete: () => void;
  onNewNote: () => void;
}

export function Toolbar({ activeNote, isDark, onToggleTheme, onSave, onDownload, onDelete, onNewNote }: ToolbarProps) {
  const wordCount = activeNote?.content.trim() ? activeNote.content.trim().split(/\s+/).length : 0;
  const charCount = activeNote?.content.length || 0;

  return (
    <div className="h-14 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 flex items-center justify-between px-4 sticky top-0 z-10">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 font-semibold text-lg mr-4">
          <FileText size={24} />
          <span>Web Notepad</span>
        </div>
        
        <div className="h-6 w-px bg-gray-200 dark:bg-gray-700 mx-2"></div>

        <button
          onClick={onNewNote}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md transition-colors"
          title="New Note (Ctrl+N)"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">New</span>
        </button>

        <button
          onClick={onSave}
          disabled={!activeNote}
          className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
            !activeNote
              ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
          title="Save (Auto-saved)"
        >
          <Save size={16} />
          <span className="hidden sm:inline">Save</span>
        </button>

        <button
          onClick={onDownload}
          disabled={!activeNote}
          className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
            !activeNote
              ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
              : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
          title="Download as .txt"
        >
          <Download size={16} />
          <span className="hidden sm:inline">Download</span>
        </button>

        <button
          onClick={onDelete}
          disabled={!activeNote}
          className={`flex items-center gap-2 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
            !activeNote
              ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
              : 'text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20'
          }`}
          title="Delete Note"
        >
          <Trash2 size={16} />
          <span className="hidden sm:inline">Delete</span>
        </button>
      </div>

      <div className="flex items-center gap-4">
        {activeNote && (
          <div className="hidden md:flex items-center gap-4 text-xs text-gray-500 dark:text-gray-400 mr-4">
            <span>{wordCount} words</span>
            <span>{charCount} chars</span>
          </div>
        )}

        <button
          onClick={onToggleTheme}
          className="p-2 text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  );
}
