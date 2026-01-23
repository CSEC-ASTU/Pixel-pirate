import React, { useState, useEffect, useRef } from 'react';
import { 
  Sparkles, Send, BrainCircuit, ShieldAlert, 
  CheckCircle2, Plus, Loader2, History, Trash2, X,
  Archive, LayoutDashboard, MessageSquare
} from 'lucide-react';
import { analyzeProjectIdea } from '../service/api';

// UI components from your /ui folder
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  // --- 1. STATES ---
  const [description, setDescription] = useState('');
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const [step, setStep] = useState(0); 
  const [sessions, setSessions] = useState([]); 
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  
  const scrollRef = useRef(null);

  // --- 2. AUTO-SCROLL LOGIC ---
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatHistory, loading]);

  // --- 3. SESSION LOGIC (New, Load, Delete) ---
  const handleNewSession = () => {
    setDescription('');
    setUserInput('');
    setAnalysisResult(null);
    setChatHistory([]);
    setLoading(false);
    setStep(0);
  };

  const loadSession = (session) => {
    setDescription(session.description);
    setAnalysisResult(session.result);
    setChatHistory(session.chatHistory || []);
    setStep(4); 
    setIsHistoryOpen(false);
  };

  const deleteSession = (e, id) => {
    e.stopPropagation();
    setSessions(sessions.filter(s => s.id !== id));
  };

  // --- 4. CORE LOGIC: INITIAL ANALYSIS ---
  const handleStartAnalysis = async () => {
    if (!description.trim()) return;
    
    setLoading(true);
    setAnalysisResult(null);
    setChatHistory([]);
    setStep(1); 

    try {
      // Simulation of AI thinking steps
      setTimeout(() => setStep(2), 1000);
      setTimeout(() => setStep(3), 2000);

      const data = await analyzeProjectIdea({ description });
      
      setTimeout(() => {
        const resultData = data.analysis;
        setAnalysisResult(resultData);
        setLoading(false);
        setStep(4);

        // Add the initial mentor response to chat history
        const initialMentorMsg = {
          role: 'mentor',
          type: 'analysis',
          content: `I've analyzed your project. Based on a 48h hackathon timeframe, you should focus on ${resultData.complexity}. What part of the tech stack should we dive into?`,
          data: resultData, // Store the MVP data here
          time: new Date().toLocaleTimeString()
        };
        
        const newHistory = [initialMentorMsg];
        setChatHistory(newHistory);

        // Save to sessions list
        const newSession = {
          id: Date.now(),
          title: description.substring(0, 25) + "...",
          description: description,
          result: resultData,
          chatHistory: newHistory,
          date: new Date().toLocaleDateString() + " " + new Date().toLocaleTimeString()
        };
        setSessions([newSession, ...sessions]);
      }, 2500);

    } catch (err) {
      alert("Error connecting to mentor agent.");
      setLoading(false);
      setStep(0);
    }
  };

  // --- 5. LOGIC: FOLLOW-UP CHAT ---
  const handleSendMessage = async () => {
    if (!userInput.trim() || loading) return;

    const userMsg = {
      role: 'user',
      content: userInput,
      time: new Date().toLocaleTimeString()
    };

    setChatHistory(prev => [...prev, userMsg]);
    setUserInput('');
    setLoading(true);

    // Simulate AI follow-up response
    setTimeout(() => {
      const aiReply = {
        role: 'mentor',
        content: "That's a valid concern. For that specific feature, I recommend using a pre-built library to save at least 4 hours of development time. Would you like a code snippet for the implementation?",
        time: new Date().toLocaleTimeString()
      };
      setChatHistory(prev => [...prev, aiReply]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground relative overflow-hidden">
      
      {/* HISTORY DRAWER */}
      <div className={`fixed inset-y-0 right-0 w-80 bg-card border-l border-white/10 z-50 transform transition-transform duration-300 shadow-2xl ${isHistoryOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <History className="w-4 h-4" /> Past Sessions
            </h3>
            <Button variant="ghost" size="icon" onClick={() => setIsHistoryOpen(false)}>
              <X className="w-4 h-4" />
            </Button>
          </div>
          <ScrollArea className="flex-1 -mx-2 px-2">
            {sessions.length === 0 ? (
              <p className="text-center text-[10px] text-muted-foreground mt-10 uppercase tracking-widest">No History Found</p>
            ) : (
              <div className="space-y-3">
                {sessions.map((s) => (
                  <div key={s.id} onClick={() => loadSession(s)} className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-primary/50 cursor-pointer group transition-all">
                    <div className="flex justify-between items-start">
                      <p className="text-xs font-medium truncate w-40">{s.title}</p>
                      <button onClick={(e) => deleteSession(e, s.id)} className="opacity-0 group-hover:opacity-100 hover:text-destructive transition-opacity"><Trash2 className="w-3 h-3" /></button>
                    </div>
                    <p className="text-[9px] text-muted-foreground mt-1">{s.date}</p>
                  </div>
                ))}
              </div>
            )}
          </ScrollArea>
        </div>
      </div>

      {/* HEADER */}
      <header className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-card/50 backdrop-blur shrink-0">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded-lg shadow-lg shadow-primary/20">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight uppercase">Smart Hackathon Mentor</h1>
            <p className="text-[8px] text-muted-foreground uppercase tracking-[0.2em]">AI Strategy Engine</p>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <nav className="hidden lg:flex items-center gap-6 text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
             <button onClick={() => setIsHistoryOpen(true)} className="flex items-center gap-2 hover:text-primary transition-colors">
               <History className="w-3.5 h-3.5"/> Sessions
             </button>
             <button className="flex items-center gap-2 hover:text-primary transition-colors cursor-not-allowed opacity-50">
               <Archive className="w-3.5 h-3.5"/> Archive
             </button>
          </nav>
          <Button onClick={handleNewSession} size="sm" className="bg-primary hover:scale-105 transition-transform gap-2 font-bold uppercase text-[10px] px-4">
            <Plus className="w-4 h-4"/> New Session
          </Button>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        {/* LEFT SIDEBAR */}
        <aside className="w-80 border-r border-white/10 p-5 flex flex-col gap-8 bg-card/10 shrink-0">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Idea Input Panel</label>
              <Badge variant="outline" className="text-[9px] border-white/10 text-muted-foreground">DRAFT</Badge>
            </div>
            <Textarea 
              placeholder="Describe your hackathon idea, target audience, and key features..." 
              className="min-h-[220px] bg-background/50 border-white/10 text-sm focus:ring-1 ring-primary/40"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <Button 
              className="w-full bg-primary h-12 font-bold uppercase text-[11px] tracking-widest" 
              onClick={handleStartAnalysis}
              disabled={loading}
            >
              {loading && step === 1 ? <Loader2 className="animate-spin mr-2 w-4 h-4"/> : <BrainCircuit className="mr-2 w-4 h-4"/>}
              {loading && step === 1 ? "Analyzing..." : "Analyze Idea"}
            </Button>
          </div>

          <div className="space-y-4 pt-4 border-t border-white/5">
             <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Team Config</label>
             <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                   <p className="text-[8px] text-muted-foreground uppercase">Size</p>
                   <p className="text-xs font-bold mt-1">3 People</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center">
                   <p className="text-[8px] text-muted-foreground uppercase">Time</p>
                   <p className="text-xs font-bold mt-1">48 Hours</p>
                </div>
             </div>
          </div>
        </aside>

        {/* CENTER CHAT STREAM */}
        <section className="flex-1 flex flex-col relative bg-[#020617]">
          <ScrollArea className="flex-1 p-8">
            <div className="max-w-3xl mx-auto space-y-10">
              
              {chatHistory.length === 0 && !loading && (
                <div className="flex flex-col items-center justify-center py-40 text-center opacity-20">
                  <div className="w-20 h-20 rounded-3xl bg-white/5 flex items-center justify-center border border-white/10 mb-4">
                     <BrainCircuit className="w-10 h-10" />
                  </div>
                  <p className="text-xs uppercase tracking-[0.3em] font-bold">Waiting for project details...</p>
                </div>
              )}

              {chatHistory.map((msg, idx) => (
                <div key={idx} className="animate-in fade-in slide-in-from-bottom-3 duration-500">
                  <div className="flex gap-5">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors 
                      ${msg.role === 'mentor' ? 'bg-primary/20 border-primary/20 shadow-lg shadow-primary/10' : 'bg-white/5 border-white/10'}`}>
                      {msg.role === 'mentor' ? <Sparkles className="w-5 h-5 text-primary" /> : <div className="text-[9px] font-black uppercase">YOU</div>}
                    </div>
                    
                    <div className="space-y-4 flex-1">
                      <div className="flex items-center gap-3">
                         <span className={`text-[10px] font-black uppercase tracking-widest ${msg.role === 'mentor' ? 'text-primary' : 'text-slate-500'}`}>
                           [{msg.role === 'mentor' ? 'MENTOR' : 'USER'}]
                         </span>
                         <span className="text-[9px] text-muted-foreground">{msg.time}</span>
                      </div>
                      
                      <div className="bg-card/30 p-5 rounded-2xl border border-white/5 text-sm leading-relaxed text-slate-300 shadow-sm">
                        {msg.content}
                      </div>

                      {/* Render Analysis Card if message contains data */}
                      {msg.type === 'analysis' && msg.data && (
                        <Card className="bg-white/5 border-white/10 mt-6 overflow-hidden">
                          <CardHeader className="py-3 border-b border-white/5 bg-white/5 flex flex-row items-center justify-between">
                            <CardTitle className="text-[10px] uppercase font-black text-primary tracking-widest">MVP Roadmap Finalized</CardTitle>
                            <Badge className="bg-green-500/20 text-green-500 border-none text-[8px] font-bold">FEASIBILITY: {msg.data.feasibility_score}%</Badge>
                          </CardHeader>
                          <CardContent className="p-6 grid grid-cols-2 gap-8">
                            <div className="space-y-4">
                              <span className="text-[9px] text-green-500 font-black uppercase tracking-widest">Must-Have Features</span>
                              <ul className="text-xs space-y-3">
                                {msg.data.mvp_features?.map((f, i) => (
                                  <li key={i} className="text-slate-400 flex items-center gap-3">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-green-500" /> {f}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            <div className="space-y-4 opacity-40">
                               <span className="text-[9px] text-slate-500 font-black uppercase tracking-widest">Secondary / Cut</span>
                               <ul className="text-xs space-y-3">
                                  {msg.data.cuts?.map((f, i) => (
                                    <li key={i} className="text-slate-500 flex items-center gap-3 italic">
                                      <div className="w-1 h-1 rounded-full bg-slate-700 ml-1" /> {f}
                                    </li>
                                  ))}
                               </ul>
                            </div>
                          </CardContent>
                        </Card>
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex gap-5 animate-pulse">
                  <div className="w-10 h-10 rounded-xl bg-white/5" />
                  <div className="space-y-3 flex-1">
                     <div className="h-4 bg-white/5 rounded-full w-20" />
                     <div className="h-12 bg-white/5 rounded-2xl w-full max-w-sm" />
                  </div>
                </div>
              )}
              
              <div ref={scrollRef} className="h-4" />
            </div>
          </ScrollArea>

          {/* CHAT INPUT AREA */}
          <div className="p-6 border-t border-white/5 bg-background/95 backdrop-blur-xl shrink-0">
            <div className="max-w-3xl mx-auto relative group">
              <input 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:ring-1 ring-primary/40 outline-none transition-all placeholder:text-muted-foreground/30 pr-16" 
                placeholder="Ask follow-up questions about architecture, stack, or strategy..." 
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              />
              <div className="absolute right-2 top-2">
                 <Button 
                   onClick={handleSendMessage}
                   disabled={!userInput.trim() || loading}
                   size="icon" 
                   className="h-10 w-10 rounded-xl bg-primary hover:scale-105 transition-transform"
                 >
                   <Send className="w-4 h-4 text-primary-foreground" />
                 </Button>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT SIDEBAR */}
        <aside className="w-80 border-l border-white/10 p-6 bg-card/10 space-y-12 shrink-0">
          <div className="space-y-6">
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Thinking Process</h3>
            <div className="space-y-6 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5">
              <StatusStep label="Idea Analysis" done={step > 1} active={step === 1} />
              <StatusStep label="Feasibility Assessment" done={step > 2} active={step === 2} />
              <StatusStep label="Risk Mapping" done={step > 3} active={step === 3} />
            </div>
          </div>

          <div className="space-y-8">
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] flex items-center gap-2">
              <ShieldAlert className="w-3.5 h-3.5 text-primary"/> Risk Assessment
            </h3>
            <div className="space-y-8">
               <RiskBar label="Technical Complexity" value={analysisResult ? analysisResult.technical_risk || 75 : 0} color="bg-primary" />
               <RiskBar label="Overall Feasibility" value={analysisResult ? analysisResult.feasibility_score || 90 : 0} color="bg-green-500" />
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 space-y-4">
             <h3 className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Recommended Tech</h3>
             <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-[9px] bg-white/5 border-white/10 font-bold">NEXT.JS</Badge>
                <Badge variant="secondary" className="text-[9px] bg-white/5 border-white/10 font-bold">FASTAPI</Badge>
                <Badge variant="secondary" className="text-[9px] bg-white/5 border-white/10 font-bold">OPENAI</Badge>
                <Badge variant="secondary" className="text-[9px] bg-white/5 border-white/10 font-bold">SUPABASE</Badge>
             </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

// HELPER UI COMPONENTS
const StatusStep = ({ label, done, active }) => (
  <div className="flex items-center gap-5 relative z-10">
    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-700 
      ${done ? 'bg-primary border-primary shadow-lg shadow-primary/30' : 'border-white/10 bg-[#020617]'}`}>
      {done ? <CheckCircle2 className="w-3 h-3 text-primary-foreground" /> : active ? <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> : null}
    </div>
    <span className={`text-[10px] font-black transition-colors ${done || active ? 'text-foreground' : 'text-muted-foreground/30'}`}>
      {label}
    </span>
  </div>
);

const RiskBar = ({ label, value, color }) => (
  <div className="space-y-3">
    <div className="flex justify-between text-[9px] font-black uppercase tracking-widest">
      <span className="text-muted-foreground/60">{label}</span>
      <span className="text-foreground">{value}%</span>
    </div>
    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
      <div className={`h-full ${color} transition-all duration-[2000ms] ease-out shadow-[0_0_10px_rgba(255,255,255,0.1)]`} 
           style={{ width: `${value}%` }} />
    </div>
  </div>
);