import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const Dropdown = ({ trigger, items = [], align = 'right', className = '', usePortal = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const [coords, setCoords] = useState({ top: 0, left: 0 });

  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if clicking outside the trigger
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        // If using portal, check if clicking inside the portal itself
        if (usePortal) {
          const portalEl = document.getElementById('dropdown-portal');
          if (portalEl && portalEl.contains(event.target)) {
            return;
          }
        }
        setIsOpen(false);
      }
    };
    
    // Close on scroll to prevent the portal from detaching from the trigger
    const handleScroll = (e) => {
      if (usePortal && isOpen) {
        // Ignore scrolls that happen inside the dropdown itself
        const portalEl = document.getElementById('dropdown-portal');
        if (portalEl && portalEl.contains(e.target)) return;
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    if (usePortal) {
      window.addEventListener('scroll', handleScroll, true); // true for capture phase to catch all scrolling elements
    }
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      if (usePortal) {
        window.removeEventListener('scroll', handleScroll, true);
      }
    };
  }, [isOpen, usePortal]);

  const handleToggle = (e) => {
    e.stopPropagation();
    if (!isOpen && usePortal && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + window.scrollY,
        left: align === 'right' ? rect.right + window.scrollX - 192 : rect.left + window.scrollX, 
        // 192 is exactly 12rem (w-48), standard width of this dropdown
      });
    }
    setIsOpen(!isOpen);
  };

  const alignments = {
    left: 'left-0 origin-top-left',
    right: 'right-0 origin-top-right',
    center: 'left-1/2 -translate-x-1/2 origin-top',
  };

  const menuContent = (
    <motion.div
      id={usePortal ? "dropdown-portal" : undefined}
      initial={{ opacity: 0, scale: 0.95, y: -5 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -5 }}
      transition={{ duration: 0.12 }}
      style={usePortal ? { top: coords.top, left: coords.left } : {}}
      className={`absolute z-[9999] mt-2 w-48 rounded-lg bg-bg-card border border-border-main shadow-premium p-1 ${!usePortal ? alignments[align] : 'origin-top-right'}`}
    >
      {items.map((item, idx) => (
        <div key={idx}>
          {item.divider ? (
            <div className="h-px bg-border-main my-1" />
          ) : (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (item.onClick) item.onClick();
                setIsOpen(false);
              }}
              className={`w-full text-left px-3 py-2 text-sm rounded-md transition-colors flex items-center gap-2 cursor-pointer
                ${item.danger ? 'text-red-500 hover:bg-red-500/10' : 'text-text-main hover:bg-bg-accent'}`}
            >
              {item.icon && <item.icon className="h-4 w-4 text-current" />}
              <span>{item.label}</span>
            </button>
          )}
        </div>
      ))}
    </motion.div>
  );

  return (
    <div className={`relative inline-block text-left ${className}`} ref={dropdownRef}>
      <div onClick={handleToggle} className="cursor-pointer">
        {trigger}
      </div>

      <AnimatePresence>
        {isOpen && (
          usePortal 
            ? createPortal(menuContent, document.body)
            : menuContent
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dropdown;
