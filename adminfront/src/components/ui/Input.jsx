import React, { forwardRef } from 'react';

export const Input = forwardRef(({ 
  label, 
  error, 
  icon: Icon,
  className = '', 
  ...props 
}, ref) => {
  return (
    <div className="w-full flex flex-col gap-1.5 text-left">
      {label && (
        <label className="text-xs font-semibold text-text-main/80 select-none">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3 text-muted-main pointer-events-none">
            <Icon className="h-4 w-4" />
          </div>
        )}
        <input
          ref={ref}
          className={`w-full text-sm bg-bg-card text-text-main border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 transition-all placeholder:text-muted-text/50
            ${Icon ? 'pl-10' : 'pl-3'}
            ${error ? 'border-red-500 focus:ring-red-400' : 'border-border-main focus:ring-primary-main/30 focus:border-primary-main'}
            ${className}`}
          {...props}
        />
      </div>
      {error && (
        <span className="text-xs text-red-500 font-medium">
          {error}
        </span>
      )}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
