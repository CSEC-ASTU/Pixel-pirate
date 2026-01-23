import { Sparkles, History, Plus } from "lucide-react";

export default function Header({ sessionCount, onOpenHistory, onNewSession }) {
  return (
    <header className="h-14 border-b border-white/5 flex items-center justify-between px-6 bg-white/[0.02] backdrop-blur-md shrink-0">
      <div className="flex items-center gap-3">
        <div className="bg-blue-600 p-1.5 rounded-lg">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-xs text-white uppercase tracking-tight">Smart Mentor Agent</span>
      </div>
      
      <div className="flex gap-4">
        {/* SESSIONS BUTTON */}
        <button 
          onClick={onOpenHistory}
          className="flex items-center text-slate-400 text-[10px] uppercase font-bold tracking-widest hover:text-white transition-colors"
        >
          <History className="mr-2 h-4 w-4 text-blue-500"/> Sessions ({sessionCount})
        </button>

        {/* NEW SESSION BUTTON */}
        <button 
          onClick={onNewSession}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold uppercase text-[10px] px-4 py-2 rounded-lg flex items-center shadow-lg shadow-blue-500/20 active:scale-95 transition-all"
        >
          <Plus size={14} className="mr-2"/> New Session
        </button>
      </div>
    </header>
  );
}