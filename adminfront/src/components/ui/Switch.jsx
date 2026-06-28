import React from 'react';

export const Switch = ({ checked, onChange, label, className = '' }) => {
  return (
    <label className={`inline-flex items-center cursor-pointer select-none gap-3 ${className}`}>
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="sr-only peer"
        />
        <div className="w-9 h-5 bg-border-main/80 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-primary-main"></div>
      </div>
      {label && <span className="text-xs font-semibold text-text-main">{label}</span>}
    </label>
  );
};

export default Switch;
