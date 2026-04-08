"use client";

import React, { useState } from 'react';
import { addMonths, subMonths, isBefore, isSameDay } from 'date-fns';
import { CalendarHero } from './CalendarHero';
import { NotesSection } from './NotesSection';
import { CalendarGrid, SelectionState } from './CalendarGrid';

export default function WallCalendar() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  const [selection, setSelection] = useState<SelectionState>({
    startDate: null,
    endDate: null,
    hoverDate: null,
  });

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const handleGoToToday = () => setCurrentMonth(new Date());

  const handleDateClick = (date: Date) => {
    setSelection((prev) => {
      // 3rd click (both already selected) -> start new selection
      if (prev.startDate && prev.endDate) {
        return { startDate: date, endDate: null, hoverDate: null };
      }

      // 1st click (nothing selected)
      if (!prev.startDate) {
        return { ...prev, startDate: date, hoverDate: null };
      }

      // 2nd click
      // If clicking same date, treat as single day selection
      if (isSameDay(date, prev.startDate)) {
        return { ...prev, endDate: prev.startDate };
      }
      
      // If clicking a date before the start date, restart selection
      if (isBefore(date, prev.startDate)) {
        return { ...prev, startDate: date, endDate: null, hoverDate: null };
      }

      // Valid end date
      return { ...prev, endDate: date, hoverDate: null };
    });
  };

  const handleDateHover = (date: Date | null) => {
    setSelection((prev) => {
      if (prev.startDate && !prev.endDate) {
        return { ...prev, hoverDate: date };
      }
      return prev;
    });
  };

  return (
    <div className="max-w-4xl w-full mx-auto bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden">
      <CalendarHero 
        currentMonth={currentMonth}
        onPrevMonth={handlePrevMonth}
        onNextMonth={handleNextMonth}
        onGoToToday={handleGoToToday}
      />
      
      {/* 
        Responsive layout division: 
        Desktop -> flex-row (Notes left, Grid right) 
        Mobile -> flex-col (Grid first, Notes second - using CSS order or just stack)
      */}
      <div className="flex flex-col md:flex-row min-h-[400px]">
        {/* Notes section: Takes about 35% on desktop */}
        <div className="w-full md:w-[35%] order-2 md:order-1 border-t md:border-t-0 md:border-r border-slate-100">
          <NotesSection currentMonth={currentMonth} />
        </div>
        
        {/* Calendar Grid section: Takes about 65% on desktop */}
        <div className="w-full md:w-[65%] order-1 md:order-2 flex items-center justify-center bg-white">
          <CalendarGrid 
            currentMonth={currentMonth}
            selection={selection}
            onDateClick={handleDateClick}
            onDateHover={handleDateHover}
          />
        </div>
      </div>
    </div>
  );
}
