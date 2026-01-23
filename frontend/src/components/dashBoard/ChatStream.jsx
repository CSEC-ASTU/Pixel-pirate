import React from 'react';
import { Sparkles, Send, BrainCircuit, CheckCircle2 } from 'lucide-react';

export default function ChatStream({ chatHistory, loading, userInput, setUserInput, onSendMessage, scrollRef }) {
  return (
    <section className="flex-1 flex flex-col relative bg-[#020617]">
      {/* ADDED: scrollbar-width:none, ms-overflow-style:none, and webkit-scrollbar hidden */}
      <div className="flex-1 overflow-y-auto p-10 space-y-10 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div className="max-w-3xl mx-auto space-y-10">
          
          {/* Empty State */}
          {chatHistory.length === 0 && !loading && (
            <div className="flex flex-col items-center justify-center py-40 text-center opacity-20">
              <BrainCircuit className="w-24 h-24 mb-6 text-white" />
              <p className="uppercase tracking-[0.5em] text-[11px] font-black">Awaiting Project Details...</p>
            </div>
          )}

          {/* Chat Bubble Map */}
          {chatHistory.map((msg, idx) => (
            <div key={idx} className="flex gap-5 animate-in fade-in slide-in-from-bottom-3 duration-500">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${msg.role === 'mentor' ? 'bg-blue-600/20 border-blue-500/20 shadow-lg shadow-blue-500/10' : 'bg-white/5 border-white/10'}`}>
                {msg.role === 'mentor' ? <Sparkles className="w-5 h-5 text-blue-500" /> : <div className="text-[10px] font-black">YOU</div>}
              </div>
              <div className="flex-1 space-y-4">
                <div className="bg-white/[0.03] p-5 rounded-2xl border border-white/5 text-sm text-slate-300 leading-relaxed">{msg.content}</div>
                
                {msg.type === 'analysis' && msg.data && (
                  <div className="p-6 bg-blue-600/5 border border-blue-500/10 rounded-2xl grid grid-cols-2 gap-6 animate-in zoom-in-95 duration-700">
                    <div className="space-y-3">
                      <p className="text-[10px] font-bold text-blue-500 uppercase tracking-widest">Must-Have Features</p>
                      {msg.data.mvp_features.map((f, i) => (
                        <div key={i} className="text-xs text-slate-400 flex items-center gap-2">
                          <CheckCircle2 size={12} className="text-green-500"/> {f}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {loading && (
            <div className="flex gap-5 animate-pulse">
              <div className="w-10 h-10 rounded-xl bg-white/5" />
              <div className="h-10 bg-white/5 rounded-2xl w-48" />
            </div>
          )}
          <div ref={scrollRef} className="h-4" />
        </div>
      </div>

      {/* Input Bar */}
      <div className="p-6 border-t border-white/5 bg-[#020617] backdrop-blur-xl">
        <div className="max-w-3xl mx-auto relative group">
          <input 
            className="w-full bg-slate-900 border border-white/10 rounded-2xl px-6 py-4 text-sm text-slate-200 outline-none focus:ring-1 ring-blue-500/40 pr-16 transition-all" 
            placeholder="Ask follow-up questions about architecture..." 
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && onSendMessage()}
          />
          <div className="absolute right-2 top-2">
             <button 
               onClick={onSendMessage} 
               className="h-10 w-10 rounded-xl bg-blue-600 hover:scale-105 transition-transform flex items-center justify-center"
             >
               <Send size={16} className="text-white" />
             </button>
          </div>
        </div>
      </div>
    </section>
  );
}