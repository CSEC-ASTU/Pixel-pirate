// components/landingpage/Footer.jsx
export default function Footer() {
  return (
    <footer className="w-full py-6 border-t border-white/5 flex items-center justify-between text-slate-500 text-xs tracking-wide">
      <div className="flex items-center gap-6">
        <span>© 2026 Smart Hackathon Mentor</span>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-blue-400 transition-colors">Privacy</a>
          <a href="#" className="hover:text-blue-400 transition-colors">Terms</a>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span className="font-medium text-slate-400 uppercase tracking-widest text-[10px]">
          Systems Operational
        </span>
      </div>
    </footer>
  );
}