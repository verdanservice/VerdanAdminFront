import React, { useState, useRef, useEffect } from 'react';
import { FiCalendar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const DatePicker = ({
  value,
  onChange,
  placeholder = 'Select Date',
  className = '',
  label,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Initialize calendar view to the selected date or current date
  const parsedDate = value ? new Date(value) : new Date();
  const [currentYear, setCurrentYear] = useState(isNaN(parsedDate.getTime()) ? new Date().getFullYear() : parsedDate.getFullYear());
  const [currentMonth, setCurrentMonth] = useState(isNaN(parsedDate.getTime()) ? new Date().getMonth() : parsedDate.getMonth());

  // Click outside to close calendar
  useEffect(() => {
    const handleClose = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClose);
    return () => document.removeEventListener('mousedown', handleClose);
  }, []);

  // Update calendar view when value changes from outside (render-time synchronization)
  const [prevValue, setPrevValue] = useState(value);
  if (value !== prevValue) {
    setPrevValue(value);
    if (value) {
      const d = new Date(value);
      if (!isNaN(d.getTime())) {
        setCurrentYear(d.getFullYear());
        setCurrentMonth(d.getMonth());
      }
    }
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const daysOfWeek = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  // Calendar calculations
  const totalDays = new Date(currentYear, currentMonth + 1, 0).getDate();
  const startDay = new Date(currentYear, currentMonth, 1).getDay();

  // Create list of days (prev month filler, current month, next month filler)
  const prevMonthTotalDays = new Date(currentYear, currentMonth, 0).getDate();
  const dayCells = [];

  // Previous month overflow days (dimmed)
  for (let i = startDay - 1; i >= 0; i--) {
    dayCells.push({
      day: prevMonthTotalDays - i,
      month: currentMonth === 0 ? 11 : currentMonth - 1,
      year: currentMonth === 0 ? currentYear - 1 : currentYear,
      isCurrentMonth: false,
    });
  }

  // Current month days
  for (let i = 1; i <= totalDays; i++) {
    dayCells.push({
      day: i,
      month: currentMonth,
      year: currentYear,
      isCurrentMonth: true,
    });
  }

  // Next month overflow days (dimmed) to fill standard 6 rows of 7 days (42 slots)
  const remainingSlots = 42 - dayCells.length;
  for (let i = 1; i <= remainingSlots; i++) {
    dayCells.push({
      day: i,
      month: currentMonth === 11 ? 0 : currentMonth + 1,
      year: currentMonth === 11 ? currentYear + 1 : currentYear,
      isCurrentMonth: false,
    });
  }

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const formatDateString = (year, month, day) => {
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(day).padStart(2, '0');
    return `${year}-${mm}-${dd}`;
  };

  const handleSelectDay = (cell) => {
    const formatted = formatDateString(cell.year, cell.month, cell.day);
    if (onChange) {
      onChange(formatted);
    }
    setIsOpen(false);
  };

  const handleClear = () => {
    if (onChange) onChange('');
    setIsOpen(false);
  };

  const handleToday = () => {
    const today = new Date();
    const formatted = formatDateString(today.getFullYear(), today.getMonth(), today.getDate());
    if (onChange) onChange(formatted);
    setIsOpen(false);
  };

  const isSelected = (cell) => {
    if (!value) return false;
    const cellStr = formatDateString(cell.year, cell.month, cell.day);
    return cellStr === value;
  };

  const isToday = (cell) => {
    const today = new Date();
    return cell.day === today.getDate() &&
           cell.month === today.getMonth() &&
           cell.year === today.getFullYear();
  };

  const getDisplayValue = () => {
    if (!value) return '';
    const d = new Date(value);
    if (isNaN(d.getTime())) return value;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="w-full flex flex-col gap-1.5 text-left relative" ref={containerRef}>
      {label && (
        <label className="text-xs font-semibold text-text-main/80 select-none">
          {label}
        </label>
      )}

      {/* Input Trigger */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full text-xs bg-bg-card text-text-main border rounded-lg py-2 px-3 focus:outline-none flex items-center justify-between cursor-pointer select-none transition-all
          ${isOpen ? 'border-primary-main ring-2 ring-primary-main/20' : 'border-border-main hover:border-primary-main/50'}
          ${className}`}
      >
        <span className={value ? 'text-text-main font-semibold' : 'text-muted-main/50'}>
          {getDisplayValue() || placeholder}
        </span>
        <FiCalendar className="h-4 w-4 text-muted-main" />
      </div>

      {/* Calendar Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -5 }}
            transition={{ duration: 0.12 }}
            className="absolute z-50 left-0 top-[calc(100%+4px)] w-72 rounded-xl bg-bg-card border border-border-main shadow-premium p-4 select-none"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <button
                type="button"
                onClick={handlePrevMonth}
                className="p-1.5 rounded-lg border border-border-main hover:bg-bg-accent text-text-main cursor-pointer"
              >
                <FiChevronLeft className="h-4 w-4" />
              </button>

              <span className="font-display font-bold text-sm text-text-main">
                {monthNames[currentMonth]}, {currentYear}
              </span>

              <button
                type="button"
                onClick={handleNextMonth}
                className="p-1.5 rounded-lg border border-border-main hover:bg-bg-accent text-text-main cursor-pointer"
              >
                <FiChevronRight className="h-4 w-4" />
              </button>
            </div>

            {/* Week Days */}
            <div className="grid grid-cols-7 gap-1 text-center mb-1 text-[11px] font-bold text-muted-main">
              {daysOfWeek.map((day) => (
                <div key={day} className="py-1">
                  {day}
                </div>
              ))}
            </div>

            {/* Days Grid */}
            <div className="grid grid-cols-7 gap-1 text-center text-xs">
              {dayCells.map((cell, idx) => {
                const selected = isSelected(cell);
                const today = isToday(cell);
                return (
                  <button
                    type="button"
                    key={idx}
                    onClick={() => handleSelectDay(cell)}
                    className={`py-1.5 rounded-lg font-semibold transition-all cursor-pointer border
                      ${cell.isCurrentMonth ? 'text-text-main' : 'text-muted-main/30'}
                      ${selected 
                        ? 'bg-primary-main text-primary-text border-primary-main font-bold shadow-sm' 
                        : today 
                          ? 'border-primary-main/40 text-primary-main bg-primary-main/10 font-bold' 
                          : 'border-transparent hover:bg-bg-accent hover:text-text-main'}`}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="flex justify-between items-center border-t border-border-main/50 mt-4 pt-3 text-xs">
              <button
                type="button"
                onClick={handleClear}
                className="text-red-500 hover:text-red-400 font-semibold cursor-pointer py-1 px-2 hover:bg-red-500/5 rounded transition-all"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={handleToday}
                className="text-primary-main hover:text-primary-hover font-semibold cursor-pointer py-1 px-2 hover:bg-primary-main/5 rounded transition-all"
              >
                Today
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default DatePicker;
