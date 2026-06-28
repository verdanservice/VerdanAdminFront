import React from 'react';

export const SkeletonLoader = ({ type = 'text', count = 1, className = '' }) => {
  const itemStyle = `animate-pulse bg-border-main/50 rounded ${className}`;
  
  if (type === 'table') {
    return (
      <div className="w-full flex flex-col gap-3 py-2">
        <div className={`h-10 w-full ${itemStyle}`} />
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`h-12 w-full ${itemStyle}`} />
        ))}
      </div>
    );
  }

  if (type === 'card') {
    return (
      <div className={`p-6 border border-border-main rounded-xl bg-bg-card flex flex-col gap-4 shadow-premium ${className}`}>
        <div className="flex justify-between items-center">
          <div className="h-4 w-24 animate-pulse bg-border-main/40 rounded" />
          <div className="h-8 w-8 animate-pulse bg-border-main/40 rounded-full" />
        </div>
        <div className="h-8 w-32 animate-pulse bg-border-main/40 rounded" />
        <div className="h-4 w-40 animate-pulse bg-border-main/40 rounded" />
      </div>
    );
  }

  if (type === 'charts') {
    return (
      <div className={`p-6 border border-border-main rounded-xl bg-bg-card flex flex-col gap-4 h-[300px] justify-between shadow-premium ${className}`}>
        <div className="h-5 w-48 animate-pulse bg-border-main/40 rounded" />
        <div className="h-40 w-full animate-pulse bg-border-main/40 rounded" />
        <div className="flex gap-4">
          <div className="h-3 w-16 animate-pulse bg-border-main/40 rounded" />
          <div className="h-3 w-16 animate-pulse bg-border-main/40 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 w-full">
      {[...Array(count)].map((_, i) => (
        <div key={i} className={`h-4 w-full ${itemStyle}`} />
      ))}
    </div>
  );
};

export default SkeletonLoader;
