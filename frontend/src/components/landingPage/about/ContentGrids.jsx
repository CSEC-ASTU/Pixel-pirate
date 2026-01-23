import AboutCard from './AboutCard';
import { Layers, Zap, Clock, Code2 } from 'lucide-react';

export const Challenges = () => {
  const data = [
    { title: "Overambitious Ideas", icon: <Layers className="text-indigo-400" />, desc: "Teams often try to build a billion-dollar platform in 48 hours." },
    { title: "Pivot Exhaustion", icon: <Zap className="text-indigo-400" />, desc: "Mid-hackathon strategy changes are deadly to your timeline." },
    { title: "Technical Direction", icon: <Code2 className="text-indigo-400" />, desc: "Choosing the wrong stack leads to debugging boilerplate." },
    { title: "Time Management", icon: <Clock className="text-indigo-400" />, desc: "Prioritizing the 'cool' features over the functional MVP." }
  ];

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {data.map((item, i) => (
        <AboutCard key={i}>
          <div className="mb-4">{item.icon}</div>
          <h3 className="text-xl font-bold mb-2">{item.title}</h3>
          <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
        </AboutCard>
      ))}
    </div>
  );
};

export const StatsGrid = () => {
  const stats = [
    { val: "500+", label: "Projects", variant: "default" },
    { val: "12k", label: "Hours", variant: "dark" },
    { val: "48h", label: "Build Time", variant: "dark" },
    { val: "89%", label: "Success", variant: "primary" }
  ];

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((s, i) => (
        <AboutCard key={i} variant={s.variant} className="flex flex-col items-center justify-center py-10">
          <span className="text-4xl font-black">{s.val}</span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 mt-2">{s.label}</span>
        </AboutCard>
      ))}
    </div>
  );
};