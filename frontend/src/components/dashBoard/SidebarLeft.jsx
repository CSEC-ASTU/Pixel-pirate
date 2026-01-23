import { BrainCircuit, Loader2 } from 'lucide-react';

export default function SidebarLeft({ description, setDescription, onAnalyze, loading }) {
  return (
    <aside className="w-85 border-r border-white/5 p-6 flex flex-col gap-6 bg-[#0b1120]/10 shrink-0">
      <div className="space-y-4">
        <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Idea Input Panel</label>
        <textarea 
          placeholder="Describe your project idea..." 
          className="w-full min-h-[350px] bg-slate-900/40 border border-white/10 rounded-xl p-5 text-sm text-slate-200 outline-none focus:ring-1 ring-blue-500/40 resize-none transition-all"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button 
          className="w-full bg-blue-600 hover:bg-blue-700 text-white h-12 rounded-xl font-bold uppercase text-[11px] tracking-widest flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50" 
          onClick={onAnalyze} 
          disabled={loading}
        >
          {loading ? <Loader2 className="animate-spin w-4 h-4"/> : <BrainCircuit className="w-4 h-4"/>}
          {loading ? "Analyzing..." : "Analyze Idea"}
        </button>
      </div>
    </aside>
  );
}