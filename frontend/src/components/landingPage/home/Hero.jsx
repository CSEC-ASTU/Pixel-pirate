import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export default function Hero() {
  const [text, setText] = useState('');
  const navigate = useNavigate();

  const handleAnalyze = () => {
    if (!text.trim()) return;
    navigate('/dashboard', { state: { initialIdea: text } });
  };

  return (
    <section className="flex flex-col items-center pt-12 pb-20 text-center relative z-10">
      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_#3b82f6]" />
        <span className="text-[10px] uppercase tracking-widest font-bold text-blue-400">AI Mentor is Online</span>
      </div>

      <h1 className="text-5xl md:text-6xl font-black tracking-tight mb-6 leading-[1.15]">
        Turn your Hackathon Idea <br /> into a <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">Winning Demo</span>
      </h1>

      <div className="w-full max-w-3xl relative group mt-8">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600/20 to-cyan-500/20 rounded-2xl blur-md"></div>
        <div className="relative bg-[#0b1120] border border-slate-800 rounded-2xl p-6 md:p-8">
          <textarea 
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Describe your hackathon idea, team size, skills..."
            className="w-full h-40 bg-slate-900/40 border border-slate-800 rounded-xl p-5 text-slate-200 outline-none focus:ring-1 ring-blue-500/50 resize-none"
          />
          <div className="flex justify-end mt-4">
            <button onClick={handleAnalyze} className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold transition-all flex items-center gap-2">
              Analyze Idea <Sparkles size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}