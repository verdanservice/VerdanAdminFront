import React from 'react';
import { FiFolderOpen } from 'react-icons/fi';

export const EmptyState = ({ 
  title = 'No data available', 
  description = 'Try adjusting your search criteria or adding a new record.', 
  icon: Icon = FiFolderOpen 
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 border border-dashed border-border-main rounded-xl bg-bg-card/40 text-center select-none w-full">
      <div className="p-3 rounded-full bg-border-main/40 text-muted-main mb-3">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="font-display font-semibold text-sm text-text-main">
        {title}
      </h3>
      <p className="text-xs text-muted-main mt-1 max-w-xs">
        {description}
      </p>
    </div>
  );
};

export default EmptyState;
