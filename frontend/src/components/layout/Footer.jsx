import React from 'react';
// Changed 'Forum' to 'MessagesSquare' and ensured others match Lucide naming
import { 
  MessagesSquare, 
  Github, 
  Twitter, 
  Linkedin, 
  Mail, 
  Globe 
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 dark:border-[#282839] bg-white dark:bg-[#0f0f1a] py-12 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Section */}
        <div className="col-span-1 md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold">H</span>
            </div>
            <span className="text-xl font-bold tracking-tight">HackBuild</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-[#9d9db9] leading-relaxed">
            Empowering hackers to build production-ready MVPs in record time with verified templates.
          </p>
        </div>

        {/* Resources */}
        <div>
          <h4 className="font-bold mb-4">Resources</h4>
          <ul className="space-y-2 text-sm text-slate-500 dark:text-[#9d9db9]">
            <li className="hover:text-primary cursor-pointer">Documentation</li>
            <li className="hover:text-primary cursor-pointer">Design Kits</li>
            <li className="hover:text-primary cursor-pointer">API Reference</li>
          </ul>
        </div>

        {/* Community */}
        <div>
          <h4 className="font-bold mb-4">Community</h4>
          <ul className="space-y-2 text-sm text-slate-500 dark:text-[#9d9db9]">
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <MessagesSquare className="w-4 h-4" /> Forum
            </li>
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <Github className="w-4 h-4" /> GitHub
            </li>
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <Twitter className="w-4 h-4" /> Twitter
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold mb-4">Support</h4>
          <ul className="space-y-2 text-sm text-slate-500 dark:text-[#9d9db9]">
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <Mail className="w-4 h-4" /> contact@hackbuild.io
            </li>
            <li className="flex items-center gap-2 hover:text-primary cursor-pointer">
              <Globe className="w-4 h-4" /> Global Support
            </li>
          </ul>
        </div>

      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-100 dark:border-[#282839] flex flex-col md:row justify-between items-center gap-4">
        <p className="text-xs text-slate-400">© 2026 HackBuild AI. All rights reserved.</p>
        <div className="flex gap-6 text-xs text-slate-400">
          <span className="hover:underline cursor-pointer">Privacy Policy</span>
          <span className="hover:underline cursor-pointer">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;