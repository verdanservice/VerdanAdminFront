import React, { useState, useEffect } from 'react';
import { FiFilter, FiChevronDown, FiChevronUp, FiRotateCcw, FiSearch } from 'react-icons/fi';
import Input from '../ui/Input';
import Select from '../ui/Select';
import Button from '../ui/Button';
import DatePicker from '../ui/DatePicker';

export const FilterToolbar = ({
  onFilterChange,
  services = [],
  statuses = [],
  sortOptions = [],
  initialFilters = {},
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState(initialFilters.search || '');
  const [status, setStatus] = useState(initialFilters.status || 'All');
  const [startDate, setStartDate] = useState(initialFilters.startDate || '');
  const [endDate, setEndDate] = useState(initialFilters.endDate || '');
  const [service, setService] = useState(initialFilters.service || 'All');
  const [sortBy, setSortBy] = useState(initialFilters.sortBy || '');

  // Propagate filter updates
  useEffect(() => {
    onFilterChange({
      search,
      status,
      startDate,
      endDate,
      service,
      sortBy,
    });
  }, [search, status, startDate, endDate, service, sortBy, onFilterChange]);

  const handleReset = () => {
    setSearch('');
    setStatus('All');
    setStartDate('');
    setEndDate('');
    setService('All');
    setSortBy('');
  };

  const hasActiveFilters = 
    search !== '' || 
    status !== 'All' || 
    startDate !== '' || 
    endDate !== '' || 
    service !== 'All' || 
    sortBy !== '';

  return (
    <div className="w-full bg-bg-card border border-border-main rounded-xl p-4 shadow-sm text-left transition-all duration-300">
      {/* Header section (Always visible) */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-2 text-text-main font-semibold">
          <FiFilter className="h-4.5 w-4.5 text-primary-main" />
          <span className="font-display">Filters</span>
          {hasActiveFilters && (
            <span className="h-2 w-2 rounded-full bg-primary-main animate-pulse" />
          )}
        </div>
        
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={handleReset}
              className="flex items-center gap-1 text-xs text-red-600 hover:text-red-500 font-semibold cursor-pointer py-1 px-2 hover:bg-red-500/5 rounded transition-all"
              title="Reset Filters"
            >
              <FiRotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-1.5 text-xs font-semibold text-muted-main hover:text-text-main py-1 px-2.5 rounded border border-border-main cursor-pointer bg-bg-accent/20 transition-all select-none"
          >
            <span>{isOpen ? 'Collapse' : 'Expand'} Filters</span>
            {isOpen ? <FiChevronUp /> : <FiChevronDown />}
          </button>
        </div>
      </div>

      {/* Filter Options (Collapsible Grid) */}
      <div className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 transition-all duration-300
        ${isOpen ? 'max-h-[800px] mt-4 pt-4 border-t border-border-main/50 overflow-visible' : 'max-h-0 overflow-hidden'}`}
      >
        {/* Search Filter */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase font-bold tracking-wider text-muted-main select-none">Keyword Search</label>
          <div className="relative">
            <FiSearch className="absolute left-3 top-3 text-muted-main h-4 w-4" />
            <input
              type="text"
              placeholder="Type keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs border border-border-main rounded-lg bg-bg-accent/10 text-text-main placeholder:text-muted-text/40 focus:outline-none focus:ring-1 focus:ring-primary-main focus:border-primary-main"
            />
          </div>
        </div>

        {/* Status Filter */}
        {statuses.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase font-bold tracking-wider text-muted-main select-none">Status</label>
            <Select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              options={[{ value: 'All', label: 'All Statuses' }, ...statuses.map(st => ({ value: st, label: st }))]}
              className="py-1 px-2.5 text-xs"
            />
          </div>
        )}

        {/* Service Filter (where applicable) */}
        {services.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase font-bold tracking-wider text-muted-main select-none">Service Type</label>
            <Select
              value={service}
              onChange={(e) => setService(e.target.value)}
              options={[{ value: 'All', label: 'All Services' }, ...services.map(ser => ({ value: ser, label: ser }))]}
              className="py-1 px-2.5 text-xs"
            />
          </div>
        )}

        {/* Start Date */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase font-bold tracking-wider text-muted-main select-none">Start Date</label>
          <DatePicker
            value={startDate}
            onChange={setStartDate}
            placeholder="Select date..."
          />
        </div>

        {/* End Date */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] uppercase font-bold tracking-wider text-muted-main select-none">End Date</label>
          <DatePicker
            value={endDate}
            onChange={setEndDate}
            placeholder="Select date..."
          />
        </div>

        {/* Sort By */}
        {sortOptions.length > 0 && (
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] uppercase font-bold tracking-wider text-muted-main select-none">Sort By</label>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              options={[{ value: '', label: 'Default' }, ...sortOptions]}
              className="py-1 px-2.5 text-xs"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default FilterToolbar;
