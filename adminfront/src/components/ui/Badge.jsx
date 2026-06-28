import React from 'react';

export const Badge = ({ children, variant = 'primary', className = '' }) => {
  const baseStyle = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold transition-colors duration-150';
  
  const variants = {
    primary: 'bg-primary-main/15 text-primary-main',
    success: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400',
    danger: 'bg-red-500/15 text-red-600 dark:text-red-400',
    warning: 'bg-amber-500/15 text-amber-600 dark:text-amber-400',
    info: 'bg-sky-500/15 text-sky-600 dark:text-sky-400',
    neutral: 'bg-bg-accent text-muted-main border border-border-main',
  };

  return (
    <span className={`${baseStyle} ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

export default Badge;
