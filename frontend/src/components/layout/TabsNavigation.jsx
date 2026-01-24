import React from 'react';

const TabsNavigation = ({ tabs }) => (
  <div className="border-b border-slate-200 dark:border-[#3c3b54] mb-6">
    <div className="flex gap-8">
      {tabs.map((tab, index) => {
        const Icon = tab.icon;
        return (
          <a
            key={index}
            className={`flex items-center gap-2 pb-4 font-bold text-sm border-b-2 transition-colors ${
              tab.active
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-500 dark:text-[#9d9db9] hover:text-slate-800 dark:hover:text-white'
            }`}
            href="#"
          >
            <Icon className="w-4 h-4" />
            {tab.name}
          </a>
        );
      })}
    </div>
  </div>
);

export default TabsNavigation;