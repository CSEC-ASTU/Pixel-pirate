import React from 'react';

const ArchitectureCard = ({ component, tech, icon: Icon }) => (
  <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 p-4 rounded-xl border border-slate-700/50 hover:border-slate-600 transition-colors">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 bg-blue-500/10 rounded-lg">
        {Icon && <Icon className="w-5 h-5 text-blue-400" />}
      </div>
      <span className="font-mono text-sm font-semibold text-slate-300">
        {component}
      </span>
    </div>
    <p className="text-slate-100 font-medium">{tech}</p>
  </div>
);

export default ArchitectureCard;