import { ShieldAlert, CheckCircle2 } from 'lucide-react';

export default function SidebarRight({ step, analysisResult }) {
  return (
    <aside className="w-80 border-l border-white/5 p-8 bg-[#0b1120]/10 space-y-12 shrink-0">
      <div className="space-y-8">
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Thinking Process</h3>
        <div className="space-y-8 relative before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-[1px] before:bg-white/5">
          <Step label="Idea Analysis" done={step > 1} active={step === 1} />
          <Step label="Feasibility Mapping" done={step > 2} active={step === 2} />
          <Step label="Finalizing Roadmap" done={step > 3} active={step === 3} />
        </div>
      </div>

      <div className="space-y-8">
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
          <ShieldAlert size={14} className="text-blue-500"/> Risk Assessment
        </h3>
        <div className="space-y-8">
           <RiskBar label="Technical Complexity" value={analysisResult ? analysisResult.technical_risk : 0} color="bg-blue-500" />
           <RiskBar label="Overall Feasibility" value={analysisResult ? analysisResult.feasibility_score : 0} color="bg-green-500" />
        </div>
      </div>
    </aside>
  );
}

const Step = ({ label, done, active }) => (
  <div className="flex items-center gap-5 relative z-10">
    <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all duration-500 
      ${done ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-500/20' : 'border-white/10 bg-[#020617]'}`}>
      {done ? <CheckCircle2 className="w-3 h-3 text-white" /> : active ? <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" /> : null}
    </div>
    <span className={`text-[10px] font-bold uppercase transition-colors ${done || active ? 'text-slate-100' : 'text-slate-700'}`}>
      {label}
    </span>
  </div>
);

const RiskBar = ({ label, value, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-[9px] uppercase font-bold text-slate-500">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
      <div className={`h-full ${color} transition-all duration-[1500ms] ease-out`} style={{ width: `${value}%` }} />
    </div>
  </div>
);