import { Bot } from 'lucide-react';
import { cn } from "../../../lib/utils";

const SolutionHighlight = () => {
  return (
    <section className="relative p-8 md:p-16 rounded-[2rem] bg-gradient-to-b from-white/5 to-transparent border border-white/10 overflow-hidden">
      {/* Decorative Background Icon */}
      <Bot className="absolute right-[-20px] top-[-20px] w-64 h-64 text-indigo-500/10 -rotate-12 pointer-events-none" />
      
      <div className="relative z-10 max-w-3xl">
        <div className="flex items-center gap-2 text-indigo-400 mb-6">
          <Bot size={20} />
          <span className="text-xs font-bold uppercase tracking-widest">The Solution</span>
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          The Mentor That <br /> 
          <span className="text-indigo-400">Never Sleeps</span>
        </h2>
        
        <p className="text-gray-400 text-lg leading-relaxed mb-8">
          We realized that the best hackathon teams aren't always the most technically gifted—they are the ones with access to the <span className="text-white font-medium">best mentors</span>. 
          Smart Mentor acts as a strategic partner, mimicking the intuition of seasoned product managers.
        </p>

        <div className="flex flex-wrap gap-3">
          {["24/7 Strategic Guidance", "Scope Management", "Tech Stack Validation"].map((tag) => (
            <div 
              key={tag} 
              className="px-4 py-2 rounded-full bg-zinc-900 border border-white/5 text-[11px] font-bold uppercase tracking-wider text-gray-300 flex items-center gap-2"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
              {tag}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionHighlight;