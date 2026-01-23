import React from 'react';
// Changed 'ExpandMore' to 'ChevronDown'
import { ChevronDown } from 'lucide-react';

const FilterChips = ({ filterChips }) => {
  return (
    <div className="flex flex-wrap items-center gap-3 mb-8">
      {filterChips.map((chip, index) => (
        <button
          key={index}
          className={`px-4 py-2 rounded-full border text-sm font-medium transition-all
            ${index === 0 
              ? "bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-500/20" 
              : "bg-white dark:bg-[#1a1a2e] border-slate-200 dark:border-[#282839] text-slate-600 dark:text-[#9d9db9] hover:border-blue-400"
            }`}
        >
          {chip}
          {/* Using ChevronDown instead of ExpandMore */}
          {index === 0 && <ChevronDown className="w-4 h-4 ml-2 inline-block" />}
        </button>
      ))}
      
      <button className="text-sm font-bold text-blue-600 dark:text-blue-400 ml-2 hover:underline flex items-center gap-1">
        More Filters <ChevronDown className="w-4 h-4" />
      </button>
    </div>
  );
};

export default FilterChips;