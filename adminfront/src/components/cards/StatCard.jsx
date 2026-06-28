import React from 'react';
import { motion } from 'framer-motion';

export const StatCard = ({ title, value, icon: Icon, trend, trendType = 'up', description, delay = 0 }) => {
  const isUp = trendType === 'up';

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: delay * 0.05, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.15 } }}
      className="p-5 border border-border-main rounded-xl bg-bg-card shadow-premium hover:shadow-premium-hover flex flex-col gap-3 transition-shadow duration-200 text-left"
    >
      <div className="flex justify-between items-center">
        <span className="text-xs font-bold text-muted-main uppercase tracking-wider">
          {title}
        </span>
        <div className="p-2 rounded-lg bg-primary-main/10 text-primary-main">
          {Icon && <Icon className="h-5 w-5" />}
        </div>
      </div>
      
      <div className="flex flex-col gap-1">
        <h3 className="font-display font-bold text-2xl text-text-main">
          {value}
        </h3>
        
        {(trend || description) && (
          <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
            {trend && (
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                isUp ? 'bg-emerald-500/10 text-emerald-600' : 'bg-red-500/10 text-red-600'
              }`}>
                {trend}
              </span>
            )}
            {description && (
              <span className="text-[11px] text-muted-main">
                {description}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default StatCard;
