import React from 'react';
import { Bolt, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Navbar = () => (
  <header className="border-b border-slate-200 dark:border-[#282839] px-6 py-3 bg-white dark:bg-[#1a1a2e] sticky top-0 z-50">
    <div className="max-w-7xl mx-auto flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <div className="size-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <Bolt className="w-5 h-5" />
          </div>
          <h2 className="text-lg font-bold tracking-tight">Instant Momentum</h2>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a className="text-sm font-medium hover:text-blue-600 transition-colors" href="#">
            Dashboard
          </a>
          <a className="text-sm font-semibold text-blue-600" href="#">
            Templates
          </a>
          <a className="text-sm font-medium hover:text-blue-600 transition-colors" href="#">
            Mentors
          </a>
          <a className="text-sm font-medium hover:text-blue-600 transition-colors" href="#">
            Projects
          </a>
        </nav>
      </div>
      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            className="bg-slate-100 dark:bg-[#282839] border-none pl-10 pr-4 py-2 text-sm w-64 focus:ring-2 focus:ring-blue-600"
            placeholder="Search templates..."
          />
        </div>
        <Button className="bg-blue-600 text-white text-sm font-bold px-4 py-2 hover:bg-blue-700">
          Profile
        </Button>
        <div 
          className="size-9 rounded-full bg-slate-300 dark:bg-slate-700 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuDvgPytnbp6GNErB6VhDMKFWf_jekkaee3OBELKwkvirPMACahvRTR2bB0RJ4cnzVLQ1ypedOvNP5-EJi0LSzG7zX_0Y6lSmLmksNHdkSHfi-VQ79VP7AwOoHEm6R54fc3IJxxPFgyWdNTM--PadMmNnmWd6UNgdRxO9VaNzpUZCrkMdxWpAa86V8LPvAru567oiLzfSMehhMpaYXVvWPYlX9jK9xTS7ld9DThV8_iW0eLrh8kQgd1hlkSBS1s0CCNrJBs-a4uWzkaz')` 
          }}
        />
      </div>
    </div>
  </header>
);

export default Navbar;