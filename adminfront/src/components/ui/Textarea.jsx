import React, { forwardRef } from 'react';

export const Textarea = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className="w-full flex flex-col gap-1.5 text-left">
      {label && (
        <label className="text-xs font-semibold text-text-main/80 select-none">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        rows={3}
        className={`w-full text-sm bg-bg-card text-text-main border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 transition-all placeholder:text-muted-text/50 resize-y
          ${error ? 'border-red-500 focus:ring-red-400' : 'border-border-main focus:ring-primary-main/30 focus:border-primary-main'}
          ${className}`}
        {...props}
      />
      {error && (
        <span className="text-xs text-red-500 font-medium">
          {error}
        </span>
      )}
    </div>
  );
});

Textarea.displayName = 'Textarea';
export default Textarea;
