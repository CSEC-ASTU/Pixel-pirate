import React, { useState } from 'react';
import { 
  Sparkles, Send, BrainCircuit, ShieldAlert, 
  CheckCircle2, Plus, Loader2 
} from 'lucide-react';
import { analyzeProjectIdea } from '../service/api';

// UI components (ensure these exist in your components/ui folder)
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function Dashboard() {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  
  // Track which step of the thinking process we are on
  const [step, setStep] = useState(0); 

  const handleStartAnalysis = async () => {
    if (!description) return;
    
    setLoading(true);
    setAnalysisResult(null);
    setStep(1); // Start Idea Analysis

    try {
      // 1. Simulate the "Thinking" feel
      setTimeout(() => setStep(2), 1500); // Move to Feasibility after 1.5s
      setTimeout(() => setStep(3), 3000); // Move to Risk Mapping after 3s

      // 2. Call your actual API
      const data = await analyzeProjectIdea({ description });
      
      // 3. Once data arrives, show it
      setTimeout(() => {
        setAnalysisResult(data.analysis); // Make sure this matches your API response structure
        setLoading(false);
        setStep(4); // All done
      }, 3500);

    } catch (err) {
      alert("Error connecting to mentor agent.");
      setLoading(false);
      setStep(0);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background text-foreground">
      {/* Header */}
      <header className="h-14 border-b border-white/10 flex items-center justify-between px-6 bg-card/50">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-1.5 rounded-lg">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <span className="font-bold text-sm tracking-tight uppercase">Smart Hackathon Mentor</span>
        </div>
        <div className="flex gap-4 items-center">
          <span className="text-xs text-muted-foreground cursor-pointer hover:text-foreground">Sessions</span>
          <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
            <Plus className="w-4 h-4"/> New Session
          </Button>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden">
        {/* Left Sidebar: Idea Input Panel */}
        <aside className="w-80 border-r border-white/10 p-4 flex flex-col gap-6 bg-card/20">
          <div className="space-y-4">
            <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Idea Input Panel</label>
            <Textarea 
              placeholder="Describe your project idea..." 
              className="min-h-[250px] bg-background/50 border-white/10 focus:border-primary/50 transition-all"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
            <Button 
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-6 font-bold" 
              onClick={handleStartAnalysis}
              disabled={loading}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin mr-2"/> : <BrainCircuit className="w-5 h-5 mr-2"/>}
              {loading ? "Analyzing..." : "Analyze Idea"}
            </Button>
          </div>
        </aside>

        {/* Center: Live Mentorship Stream */}
        <section className="flex-1 flex flex-col relative bg-[#020617]">
          <ScrollArea className="flex-1 p-8">
            <div className="max-w-3xl mx-auto space-y-8">
              
              {/* Empty State */}
              {!analysisResult && !loading && (
                <div className="flex flex-col items-center justify-center py-32 opacity-20">
                  <BrainCircuit className="w-20 h-20 mb-4" />
                  <p className="text-lg font-medium">Enter your idea to begin the mentorship session</p>
                </div>
              )}

              {/* Loading State Skeleton */}
              {loading && !analysisResult && (
                <div className="space-y-6 animate-pulse">
                   <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-full bg-white/5" />
                      <div className="space-y-2 flex-1">
                        <div className="h-4 bg-white/5 rounded w-3/4" />
                        <div className="h-4 bg-white/5 rounded w-1/2" />
                      </div>
                   </div>
                   <div className="h-40 bg-white/5 rounded-xl w-full" />
                </div>
              )}

              {/* Real Result Display */}
              {analysisResult && (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <div className="flex gap-4 mb-8">
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5 text-primary" />
                    </div>
                    <div className="bg-card/50 p-4 rounded-2xl border border-white/5">
                      <p className="text-sm leading-relaxed text-slate-300">
                        I've analyzed your project idea. Based on a hackathon timeframe, 
                        you should focus on <strong>{analysisResult.complexity || "the core MVP"}</strong>.
                      </p>
                    </div>
                  </div>

                  <Card className="bg-card/40 border-white/10 overflow-hidden backdrop-blur-sm">
                    <CardHeader className="py-4 border-b border-white/5 bg-white/5">
                      <CardTitle className="text-[10px] uppercase font-bold text-primary tracking-widest">Recommended MVP Scope</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 grid grid-cols-2 gap-8">
                      <div className="space-y-3">
                        <span className="text-[10px] text-green-500 font-bold uppercase">Must-Have Features</span>
                        <ul className="text-xs space-y-2">
                          {analysisResult.mvp_features?.map((f, i) => (
                            <li key={i} className="text-slate-400 flex items-start gap-2">
                              <span className="text-green-500">•</span> {f}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="space-y-3 opacity-60">
                         <span className="text-[10px] text-slate-500 font-bold uppercase">Cut for Demo</span>
                         <ul className="text-xs space-y-2">
                            <li className="text-slate-500">• User Authentication</li>
                            <li className="text-slate-500">• Complex UI Animations</li>
                         </ul>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Chat Input Area */}
          <div className="p-6 border-t border-white/5 bg-background/80 backdrop-blur">
            <div className="max-w-3xl mx-auto relative">
              <input 
                className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-sm focus:ring-1 ring-primary/50 outline-none transition-all pr-14" 
                placeholder="Ask your mentor anything about the architecture..." 
              />
              <Button size="icon" className="absolute right-2 top-2 h-10 w-10 bg-primary hover:bg-primary/80">
                <Send className="w-4 h-4 text-primary-foreground" />
              </Button>
            </div>
          </div>
        </section>

        {/* Right Sidebar: Thinking & Risk */}
        <aside className="w-80 border-l border-white/10 p-6 bg-card/20 space-y-10">
          <div>
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase mb-6 tracking-widest">Thinking Process</h3>
            <div className="space-y-6">
              <StatusStep label="Idea Analysis" done={step > 1} active={step === 1} />
              <StatusStep label="Feasibility Assessment" done={step > 2} active={step === 2} />
              <StatusStep label="Risk Mapping" done={step > 3} active={step === 3} />
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold text-muted-foreground uppercase mb-6 tracking-widest flex items-center gap-2">
              <ShieldAlert className="w-3 h-3"/> Risk Assessment
            </h3>
            <div className="space-y-6">
               <RiskBar label="Technical Complexity" value={analysisResult ? 75 : 0} color="bg-primary" />
               <RiskBar label="Feasibility" value={analysisResult ? 90 : 0} color="bg-green-500" />
            </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

// Helper Components for Cleaner Code
const StatusStep = ({ label, done, active }) => (
  <div className="flex items-center gap-4 group">
    <div className={`
      w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-500
      ${done ? 'bg-primary border-primary' : 'border-white/10 bg-white/5'}
      ${active ? 'ring-2 ring-primary/20 scale-110' : ''}
    `}>
      {done ? <CheckCircle2 className="w-3 h-3 text-primary-foreground" /> : active ? <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> : null}
    </div>
    <span className={`text-xs transition-colors ${done || active ? 'text-foreground' : 'text-slate-600'}`}>
      {label}
    </span>
  </div>
);

const RiskBar = ({ label, value, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[10px] font-bold uppercase tracking-tighter">
      <span className="text-slate-500">{label}</span>
      <span className="text-slate-300">{value}%</span>
    </div>
    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
      <div 
        className={`h-full ${color} transition-all duration-[1500ms] ease-out`} 
        style={{ width: `${value}%` }} 
      />
    </div>
  </div>
);