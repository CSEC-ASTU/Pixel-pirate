// components/landingpage/Hero.jsx
import { Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section className="flex flex-col items-center pt-6 pb-20 text-center">
      
      {/* Online Badge */}
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
        <span className="text-[10px] uppercase tracking-widest font-bold text-blue-400">
          AI Mentor is Online
        </span>
      </div>

      {/* Balanced Heading size */}
      <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6 max-w-3xl leading-[1.15]">
        Turn your Hackathon Idea <br />
        into a <span className="bg-linear-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Winning Demo</span>
      </h1>

      <p className="text-slate-400 text-lg max-w-xl mb-12 leading-relaxed">
        Your AI-powered strategist for scoping, tech-stack selection, and pitch preparation.
      </p>

      {/* Balanced Card - max-w-3xl (768px) matches your original screenshot best */}
      <div className="w-full max-w-3xl relative group">
        <div className="absolute -inset-0.5 bg-linear-to-r from-blue-600/20 to-cyan-500/20 rounded-2xl blur-md opacity-75"></div>
        
        <div className="relative bg-[#0b1120] border border-slate-800/60 rounded-2xl p-6 md:p-8 shadow-2xl">
          <div className="flex items-center gap-2 mb-4 text-blue-400">
            <div className="w-2 h-2 rounded-full bg-blue-500" />
            <span className="text-xs font-bold uppercase tracking-wider">Project Brainstorming</span>
          </div>

          <textarea 
            placeholder="Describe your hackathon idea, team size, skills, and time left..."
            className="w-full h-40 bg-slate-900/40 border border-slate-800 rounded-xl p-5 text-base text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all resize-none"
          />

          <div className="flex flex-col sm:flex-row items-center justify-between mt-6 gap-4">
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#0b1120] bg-slate-800" />
                ))}
              </div>
              <p className="text-[11px] text-slate-500 font-medium tracking-tight">Join 2k+ developers today</p>
            </div>

            <button className="w-full sm:w-auto flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/20 active:scale-[0.98]">
              Analyze Idea
              <Sparkles size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}