import React from 'react';
import { format } from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CalendarHeroProps {
  currentMonth: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onGoToToday: () => void;
}

export function CalendarHero({ currentMonth, onPrevMonth, onNextMonth, onGoToToday }: CalendarHeroProps) {
  return (
    <div className="relative w-full h-[350px] sm:h-[400px] bg-slate-100 overflow-hidden rounded-t-2xl shadow-sm">
      {/* Background Hero Image */}
      <img
        src="https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=1200&q=80"
        alt="Mountain Climbing"
        className="absolute inset-0 w-full h-full object-cover"
      />
      
      {/* Top bindings (Spine effect) */}
      <div className="absolute top-0 left-0 right-0 h-4 flex justify-between px-8 z-20 space-x-2 w-full justify-center opacity-80">
         {[...Array(15)].map((_, i) => (
           <div key={i} className="w-1.5 h-6 bg-slate-800 rounded-b-md shadow-md border border-slate-600"></div>
         ))}
      </div>

      {/* Blue Diagonal Overlay 
          Creates the geometric shape seen in the image at the bottom of the hero section 
      */}
      <div className="absolute inset-0 flex items-end">
        <svg
          viewBox="0 0 1000 300"
          preserveAspectRatio="none"
          className="w-full h-32 md:h-48 text-blue-500 fill-current translate-y-[1px]"
        >
          <polygon points="0,300 0,150 400,300 1000,100 1000,300" />
        </svg>
      </div>

      {/* Date & Navigation Controls overlay */}
      <div className="absolute bottom-4 right-6 md:bottom-8 md:right-10 text-white z-10 flex flex-col items-end">
        <div className="text-3xl md:text-4xl font-light tracking-widest drop-shadow-md">
          {format(currentMonth, 'yyyy')}
        </div>
        <div className="text-4xl md:text-5xl font-bold tracking-wider drop-shadow-lg uppercase mt-1">
          {format(currentMonth, 'MMMM')}
        </div>

        {/* Enhanced Navigation Controls */}
        <div className="flex items-center gap-3 mt-4 text-white/90">
           <button
             onClick={onGoToToday}
             className="flex items-center gap-1 text-xs md:text-sm font-medium tracking-wide uppercase px-3 py-1.5 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm mr-2"
             title="Go to Today"
           >
             <CalendarIcon className="w-4 h-4" /> Today
           </button>
           <button 
             onClick={onPrevMonth}
             className="p-1.5 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm"
             aria-label="Previous Month"
           >
             <ChevronLeft className="w-6 h-6" />
           </button>
           <button 
             onClick={onNextMonth}
             className="p-1.5 rounded-full hover:bg-white/20 transition-colors backdrop-blur-sm"
             aria-label="Next Month"
           >
             <ChevronRight className="w-6 h-6" />
           </button>
        </div>
      </div>
    </div>
  );
}
