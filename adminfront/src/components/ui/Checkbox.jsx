import React, { forwardRef } from 'react';

export const Checkbox = forwardRef(({ label, className = '', error, ...props }, ref) => {
  return (
    <div className={`flex flex-col gap-1 text-left ${className}`}>
      <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
        <input
          type="checkbox"
          ref={ref}
          className="h-4.5 w-4.5 rounded border-border-main text-primary-main focus:ring-primary-main/30 cursor-pointer bg-bg-card accent-primary-main"
          {...props}
        />
        {label && <span className="text-sm font-semibold text-text-main">{label}</span>}
      </label>
      {error && <span className="text-xs text-red-500 font-medium">{error}</span>}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';
export default Checkbox;
