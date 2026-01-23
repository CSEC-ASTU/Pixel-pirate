// components/landingpage/Header.jsx
export default function Header() {
  return (
    // Increased py-6 to py-10 and text-sm to text-base
    <header className="flex items-center justify-between py-5 w-full border-b border-white/5">
      <div className="flex items-center gap-4">
        {/* Larger Icon Box */}
        <div className="bg-blue-600 p-2.5 rounded-xl shadow-xl shadow-blue-600/20">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        {/* Larger Text */}
        <span className="font-extrabold text-2xl tracking-tight text-white">Smart Mentor</span>
      </div>
      
      <nav className="flex items-center gap-10 text-base font-semibold text-slate-400">
        <a href="/features" className="hover:text-white transition-all hover:scale-105">Features</a>
        <a href="/templates" className="hover:text-white transition-all hover:scale-105">Templates</a>
        <a href="/docs" className="hover:text-white transition-all hover:scale-105">Docs</a>
        <a href="/about" className="hover:text-white transition-all hover:scale-105">About</a>
        {/* Larger Button */}
        <button className="bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-xl text-white font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95">
          Login
        </button>
      </nav>
    </header>
  );
}