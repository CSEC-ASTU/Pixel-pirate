const Footer = () => (
  <footer className="border-t border-white/5 py-12 mt-20">
    <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-black text-xs">
          SM
        </div>
        <span className="text-sm font-medium text-gray-400 italic">Smart Mentor © 2024</span>
      </div>
      
      <nav className="flex gap-8">
        {['Privacy', 'Terms', 'Twitter', 'Discord'].map((link) => (
          <a 
            key={link} 
            href={`#${link.toLowerCase()}`} 
            className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-indigo-400 transition-colors"
          >
            {link}
          </a>
        ))}
      </nav>
    </div>
  </footer>
);

export default Footer;