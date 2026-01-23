import React from 'react';
import { cn } from '../../utils/cn';

const StatsCard = ({ title, value, icon: Icon, progress, className }) => (
  <div className={cn(
    "bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-800 p-6 hover:border-slate-700 transition-colors",
    className
  )}>
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-slate-400">{title}</p>
        <h3 className="text-2xl font-bold text-slate-100">{value}</h3>
      </div>
      {Icon && <Icon className="w-8 h-8 text-blue-500" />}
    </div>
    {progress !== undefined && (
      <div className="w-full bg-slate-800 rounded-full h-2 mt-4">
        <div 
          className="bg-emerald-500 h-2 rounded-full transition-all duration-300" 
          style={{ width: `${progress}%` }}
        />
      </div>
    )}
  </div>
);

export default StatsCard;