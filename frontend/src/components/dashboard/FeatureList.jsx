import React from 'react';
import { CheckCircle, Sparkles } from 'lucide-react';

const FeatureList = ({ mustHave, niceToHave }) => (
  <div className="space-y-6">
    <div>
      <h3 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
        <CheckCircle className="w-4 h-4 text-emerald-500" />
        MUST-HAVE FEATURES
      </h3>
      <ul className="space-y-2">
        {mustHave.map((feature) => (
          <li key={feature.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
            <CheckCircle className="w-5 h-5 text-slate-400" />
            <span className="flex-1 text-slate-300">{feature.name}</span>
            {feature.completed ? (
              <span className="px-2 py-1 text-xs font-medium bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
                Completed
              </span>
            ) : (
              <span className="px-2 py-1 text-xs font-medium border border-slate-600 text-slate-400 rounded-full">
                Pending
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>

    <div>
      <h3 className="font-semibold text-slate-300 mb-3 flex items-center gap-2">
        <Sparkles className="w-4 h-4 text-purple-500" />
        NICE-TO-HAVE (POST-HACKATHON)
      </h3>
      <ul className="space-y-2">
        {niceToHave.map((feature) => (
          <li key={feature.id} className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-slate-700/50">
            <Sparkles className="w-5 h-5 text-slate-500" />
            <span className="text-slate-400">{feature.name}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default FeatureList;