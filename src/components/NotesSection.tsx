import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

interface NotesSectionProps {
  currentMonth: Date;
}

export function NotesSection({ currentMonth }: NotesSectionProps) {
  const monthKey = format(currentMonth, 'yyyy-MM');
  const storageKey = `notes-${monthKey}`;
  
  const [notes, setNotes] = useState('');
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage when the month changes
  useEffect(() => {
    const savedNotes = localStorage.getItem(storageKey);
    setNotes(savedNotes || '');
    setIsLoaded(true);
  }, [storageKey]);

  // Save to local storage on change
  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setNotes(val);
    localStorage.setItem(storageKey, val);
  };

  if (!isLoaded) return null; // Avoid hydration mismatch

  return (
    <div className="flex flex-col h-full w-full px-4 sm:px-8 py-6 border-r border-slate-100/50">
      <h3 className="text-sm font-bold text-slate-800 tracking-wider mb-4 uppercase ml-2">Notes</h3>
      
      {/* Paper lines style effect */}
      <div className="relative flex-1 min-h-[250px]">
        <div 
           className="absolute inset-0 pointer-events-none"
           style={{
             backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #e2e8f0 31px, #e2e8f0 32px)',
             backgroundPosition: '0 1px',
           }}
        />
        <textarea
          value={notes}
          onChange={handleNotesChange}
          placeholder="Jot down important things..."
          className="w-full h-full bg-transparent resize-none focus:outline-none focus:ring-0 leading-[32px] text-slate-700 p-0 text-md overflow-hidden relative z-10"
          style={{ lineHeight: '32px' }}
        />
      </div>
    </div>
  );
}
