import React, { forwardRef, useState, useRef, useEffect } from 'react';
import { FiChevronDown } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

export const Select = forwardRef(({ 
  label, 
  options = [], 
  error, 
  className = '', 
  placeholder,
  value,
  onChange,
  defaultValue,
  ...props 
}, ref) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedValue, setSelectedValue] = useState(value || defaultValue || "");
  const containerRef = useRef(null);
  const hiddenSelectRef = useRef(null);

  // Sync selectedValue state with value prop
  useEffect(() => {
    if (value !== undefined) {
      setSelectedValue(value);
    }
  }, [value]);

  // Click outside closes dropdown
  useEffect(() => {
    const handleClose = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClose);
    return () => document.removeEventListener('mousedown', handleClose);
  }, []);

  const handleSelectOption = (optVal) => {
    setSelectedValue(optVal);
    setIsOpen(false);

    // Sync with native select element
    if (hiddenSelectRef.current) {
      hiddenSelectRef.current.value = optVal;
      // Dispatch change event so react-hook-form or parent custom handlers receive it
      const event = new Event('change', { bubbles: true });
      hiddenSelectRef.current.dispatchEvent(event);
    }

    if (onChange) {
      // If parent has a custom onChange prop
      onChange({ target: { name: props.name, value: optVal } });
    }
  };

  const selectedOption = options.find(o => String(o.value) === String(selectedValue));
  const displayLabel = selectedOption ? selectedOption.label : (placeholder || (options[0]?.label || 'Select...'));

  return (
    <div className="w-full flex flex-col gap-1.5 text-left relative" ref={containerRef}>
      {label && (
        <label className="text-xs font-semibold text-text-main/80 select-none">
          {label}
        </label>
      )}

      {/* Custom Dropdown Trigger */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full text-sm bg-bg-card text-text-main border rounded-lg py-2 px-3 focus:outline-none flex items-center justify-between cursor-pointer select-none transition-all
          ${error ? 'border-red-500 ring-2 ring-red-400/20' : 'border-border-main hover:border-primary-main/50'}
          ${isOpen ? 'border-primary-main ring-2 ring-primary-main/20' : ''}
          ${className}`}
      >
        <span className="truncate">{displayLabel}</span>
        <FiChevronDown className={`h-4 w-4 text-muted-main transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {/* Hidden Native Select for react-hook-form ref forwarding */}
      <select
        ref={(el) => {
          hiddenSelectRef.current = el;
          if (typeof ref === 'function') ref(el);
          else if (ref) ref.current = el;
        }}
        value={selectedValue}
        onChange={(e) => {
          setSelectedValue(e.target.value);
          if (onChange) onChange(e);
        }}
        className="sr-only"
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>

      {/* Custom Options Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -5 }}
            transition={{ duration: 0.12 }}
            className="absolute z-50 left-0 right-0 top-[calc(100%+4px)] max-h-60 overflow-y-auto rounded-lg bg-bg-card border border-border-main shadow-premium p-1"
          >
            {placeholder && (
              <button
                type="button"
                onClick={() => handleSelectOption("")}
                className="w-full text-left px-3 py-2 text-xs text-muted-main rounded-md hover:bg-bg-accent transition-colors cursor-pointer font-medium"
              >
                {placeholder}
              </button>
            )}
            {options.map((opt) => (
              <button
                type="button"
                key={opt.value}
                onClick={() => handleSelectOption(opt.value)}
                className={`w-full text-left px-3 py-2 text-xs rounded-md transition-colors cursor-pointer flex items-center justify-between font-semibold
                  ${String(opt.value) === String(selectedValue)
                    ? 'bg-primary-main/10 text-primary-main font-bold'
                    : 'text-text-main hover:bg-bg-accent'}`}
              >
                <span>{opt.label}</span>
                {String(opt.value) === String(selectedValue) && (
                  <span className="text-primary-main">✓</span>
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {error && (
        <span className="text-xs text-red-500 font-medium">
          {error}
        </span>
      )}
    </div>
  );
});

Select.displayName = 'Select';
export default Select;
