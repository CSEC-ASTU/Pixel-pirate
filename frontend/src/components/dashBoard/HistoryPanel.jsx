import React from 'react';
import { X, History, ChevronRight, Layout } from 'lucide-react';

export default function HistoryPanel({ isOpen, onClose, sessions, onLoad }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-in fade-in" onClick={onClose} />
      
      {/* Drawer */}
      <div className="relative w-85 bg-[#0b1120] border-l border-white/5 h-full shadow-2xl animate-in slide-in-from-right duration-300 flex flex-col">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
          <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500 flex items-center gap-3">
            <History size={16} /> Saved Sessions
          </h3>
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-xl text-slate-500 transition-all"><X size={20}/></button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4 custom-scrollbar">
          {sessions.length === 0 ? (
            <div className="text-center py-20 opacity-20">
              <Layout size={40} className="mx-auto mb-4" />
              <p className="text-[10px] uppercase font-black tracking-widest">No Sessions Recorded</p>
            </div>
          ) : (
            sessions.map((s) => (
              <div 
                key={s.id} 
                onClick={() => onLoad(s)}
                className="p-5 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-blue-500/40 hover:bg-blue-500/[0.03] cursor-pointer group transition-all"
              >
                <p className="text-xs font-bold text-slate-200 group-hover:text-blue-400 truncate mb-2">{s.title}</p>
                <div className="flex justify-between items-center">
                   <span className="text-[9px] text-slate-600 font-black uppercase">{s.date}</span>
                   <div className="text-[9px] font-bold text-blue-600 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-all">
                     RESTORE SESSION <ChevronRight size={10} />
                   </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}