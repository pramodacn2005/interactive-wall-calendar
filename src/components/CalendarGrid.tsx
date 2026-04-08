import React, { useMemo } from 'react';
import { 
  startOfWeek, 
  endOfWeek, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  isToday, 
  isWeekend, 
  isBefore,
  format
} from 'date-fns';
import { cn } from '@/lib/utils';

export interface SelectionState {
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
}

interface CalendarGridProps {
  currentMonth: Date;
  selection: SelectionState;
  onDateClick: (date: Date) => void;
  onDateHover: (date: Date | null) => void;
}

const WEEKDAYS = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

export function CalendarGrid({ currentMonth, selection, onDateClick, onDateHover }: CalendarGridProps) {
  // Memoize the grid building to prevent unnecessary re-rendering
  const daysInGrid = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    // Use weekStartsOn: 1 for Monday
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });
    return eachDayOfInterval({ start: startDate, end: endDate });
  }, [currentMonth]);

  const { startDate, endDate, hoverDate } = selection;

  const isSelected = (day: Date) => {
    if (startDate && isSameDay(day, startDate)) return true;
    if (endDate && isSameDay(day, endDate)) return true;
    return false;
  };

  const isBetween = (day: Date) => {
    // True selection interval
    if (startDate && endDate) {
      return day > startDate && day < endDate;
    }
    // Hover interval
    if (startDate && hoverDate && !endDate) {
      if (hoverDate > startDate) {
         return day > startDate && day < hoverDate;
      }
    }
    return false;
  };

  return (
    <div className="w-full py-6 px-4 sm:px-8" role="grid" aria-label="Calendar month">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 mb-4 place-items-center">
        {WEEKDAYS.map((day, i) => (
          <div 
            key={day} 
            className={cn(
              "text-xs font-bold tracking-widest",
              i >= 5 ? "text-blue-500" : "text-slate-800"
            )}
          >
            {day}
          </div>
        ))}
      </div>

      {/* Grid cells */}
      <div className="grid grid-cols-7 gap-y-2 place-items-center" onMouseLeave={() => onDateHover(null)}>
        {daysInGrid.map((day, idx) => {
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isDayToday = isToday(day);
          const weekend = isWeekend(day);
          const selected = isSelected(day);
          const between = isBetween(day);
          const isStart = startDate && isSameDay(day, startDate);
          const isEnd = endDate && isSameDay(day, endDate);

          return (
            <div 
              key={day.toString()} 
              className="w-full flex justify-center py-1 relative"
            >
               {/* Background highlight for ranges */}
               {between && (
                 <div className={cn(
                   "absolute inset-y-1 bg-blue-50 z-0",
                   "w-full",
                   // If only one date is picked and hovering below, handle rounded edge? Actually full width works well for between
                 )} />
               )}
               {/* Start connection */}
               {isStart && (endDate || hoverDate) && (!endDate ? hoverDate! > startDate : true) && (
                 <div className="absolute inset-y-1 right-0 w-1/2 bg-blue-50 z-0" />
               )}
               {/* End connection */}
               {isEnd && startDate && (
                 <div className="absolute inset-y-1 left-0 w-1/2 bg-blue-50 z-0" />
               )}
               {/* Fake end connection for hovering */}
               {!endDate && startDate && hoverDate && isSameDay(day, hoverDate) && hoverDate > startDate && (
                 <div className="absolute inset-y-1 left-0 w-1/2 bg-blue-50 z-0" />
               )}

              <button
                onClick={() => onDateClick(day)}
                onMouseEnter={() => onDateHover(day)}
                aria-label={format(day, 'MMMM d, yyyy')}
                className={cn(
                  "relative z-10 w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-200",
                  !isCurrentMonth 
                    ? "text-slate-300 pointer-events-none" // Trailing/leading days disabled and faded
                    : weekend && !selected && !isDayToday ? "text-blue-500" : "text-slate-700",
                  "hover:bg-slate-100 hover:text-slate-900",
                  isDayToday && !selected && "border-2 border-blue-400 bg-blue-50 text-blue-700",
                  selected && "bg-blue-600 text-white shadow-md hover:bg-blue-700 hover:text-white"
                )}
              >
                {format(day, 'd')}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
