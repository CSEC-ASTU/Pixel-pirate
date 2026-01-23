import { Rocket } from 'lucide-react';

const Hero = () => (
  <section className="relative pt-32 pb-20 text-center">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-indigo-600/10 blur-[120px] rounded-full -z-10" />
    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
      Built for Hackathons. <br />
      <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-blue-400">
        Inspired by Real Mentors.
      </span>
    </h1>
    <p className="max-w-2xl mx-auto text-gray-400 text-lg mb-10">
      Bridging the gap between raw ideas and shipping functional products with AI-driven mentorship that never sleeps.
    </p>
    <div className="flex flex-col sm:flex-row justify-center gap-4">
      {/* <button className="bg-indigo-600 hover:bg-indigo-700 px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2">
        Join the Beta <Rocket size={18} />
      </button>
      <button className="bg-white/5 hover:bg-white/10 border border-white/10 px-8 py-3 rounded-xl font-bold transition-colors"> */}
        {/* Read Our Story
      </button> */}
    </div>
  </section>
);

export default Hero;