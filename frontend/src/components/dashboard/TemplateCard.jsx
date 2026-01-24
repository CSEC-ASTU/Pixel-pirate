import React from 'react';
import { ArrowRight, Layers, CheckCircle } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const TemplateCard = ({ template, getRiskBadgeStyles }) => {
  const { title, category, categoryIcon: CategoryIcon, riskLevel, riskColor, description, stack, mvp, imageUrl } = template;

  return (
    <Card className="bg-white dark:bg-[#1a1a2e] border border-slate-200 dark:border-[#282839] hover:border-primary/50 transition-all overflow-hidden group flex flex-col h-full">
      <div 
        className="h-48 bg-cover bg-center relative"
        style={{ backgroundImage: `url(${imageUrl})` }}
      >
        <Badge className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white border-none">
          <CategoryIcon className="w-3 h-3 mr-1" />
          {category}
        </Badge>
      </div>
      <CardContent className="p-6 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold group-hover:text-primary transition-colors">
            {title}
          </h3>
          <Badge variant="outline" className={getRiskBadgeStyles(riskColor)}>
            {riskLevel}
          </Badge>
        </div>
        <p className="text-slate-500 dark:text-[#9d9db9] text-sm mb-4 line-clamp-2">
          {description}
        </p>
        <div className="space-y-3 mb-6 flex-1">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <Layers className="w-4 h-4 text-blue-500" />
            Stack: {stack}
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
            <CheckCircle className="w-4 h-4 text-blue-500" />
            MVP: {mvp}
          </div>
        </div>
        <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
          Use This Template
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </CardContent>
    </Card>
  );
};

export default TemplateCard;