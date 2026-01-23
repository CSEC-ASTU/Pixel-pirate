import React from 'react';
import Header from '../components/landingPage/home/Header';
import Hero from '../components/landingPage/home/Hero';
import Footer from '../components/landingPage/home/Footer';

export default function Home() {
  return (
    /* Main Layout: Background color and centering */
    <div className="relative min-h-screen w-full bg-[#030712] text-slate-200 selection:bg-blue-500/30 overflow-x-hidden flex flex-col items-center">
      
      {/* BACKGROUND EFFECTS LAYER */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        {/* Blue Radial Glow */}
        <div 
          className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-full h-[800px] opacity-40"
          style={{
            background: 'radial-gradient(circle at center, rgba(37, 99, 235, 0.15) 0%, transparent 70%)',
            filter: 'blur(120px)'
          }}
        />
      </div>

      {/* CONTENT LAYER */}
      <div className="relative z-10 w-full max-w-[98%] px-2 sm:px-4 flex flex-col min-h-screen">
        <Header />
        
        {/* main flex-grow pushes footer to the bottom */}
        <main className="flex-grow">
          <Hero />
        </main>

        <Footer />
      </div>
    </div>
  );
}