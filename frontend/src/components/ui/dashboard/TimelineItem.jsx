import React from 'react';
import { CheckCircle } from 'lucide-react';

const TimelineItem = ({ hours, title, description, progress, completed }) => (
  <div className="border-l-2 border-blue-500/30 pl-4 relative">
    <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 rounded-full border-4 border-slate-900" />
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div>
        <p className="font-semibold text-slate-300">{hours}</p>
        <p className="font-bold text-slate-100">{title}</p>
        <p className="text-sm text-slate-400 mt-1">{description}</p>
      </div>
      <div className="flex items-center gap-3">
        <div className="w-24 bg-slate-800 rounded-full h-2">
          <div 
            className="bg-blue-500 h-2 rounded-full" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="text-sm font-medium min-w-[40px]">{progress}%</span>
        {completed && <CheckCircle className="w-5 h-5 text-emerald-500" />}
      </div>
    </div>
  </div>
);

export default TimelineItem;