import React from 'react';
// Changed 'Add' to 'Plus'
import { Plus } from 'lucide-react';
import { Card } from '@/components/ui/card';

const ProposeCard = () => {
  return (
    <Card className="border-2 border-dashed border-slate-200 dark:border-[#282839] bg-transparent hover:bg-slate-50 dark:hover:bg-[#1a1a2e] transition-all cursor-pointer group flex flex-col items-center justify-center p-8 h-full min-h-[350px]">
      <div className="w-14 h-14 rounded-full bg-slate-100 dark:bg-[#282839] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        {/* Using Plus instead of Add */}
        <Plus className="w-8 h-8 text-slate-400 group-hover:text-primary" />
      </div>
      <h3 className="text-xl font-bold mb-2 text-slate-700 dark:text-slate-200">Propose Custom Idea</h3>
      <p className="text-sm text-slate-500 dark:text-[#9d9db9] text-center">
        Can't find a template that fits? Describe your project and we'll generate a custom architecture for you.
      </p>
    </Card>
  );
};

export default ProposeCard;