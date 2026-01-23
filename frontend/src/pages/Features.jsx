import React from "react";
// Import icons
import { Lightbulb, LayoutPanelLeft, ShieldAlert, Cpu, MessageSquareCode, Presentation, MousePointer2, Layers, Trophy } from "lucide-react";

// Correct shadcn imports
import { Button } from "@/components/ui/button"; // Note: shadcn usually uses lowercase 'button'
import { Card } from "@/components/ui/card";

// If you put the FeatureCard I gave you in a features folder:
import { FeatureCard } from "../components/landingPage/feature/FeatureCard";
import Header from "../components/Header";
const LandingPage = () => {
  const features = [
    { icon: Lightbulb, title: "Idea Analysis", description: "Evaluating market fit and novelty to ensure your concept stands out among hundreds of entries." },
    { icon: LayoutPanelLeft, title: "Smart MVP Scoping", description: "Trimming the fat to meet deadlines without sacrificing the core value that judges look for." },
    { icon: ShieldAlert, title: "Feasibility & Risk", description: "Identifying technical blockers early to keep your momentum high and avoid last-minute pivots." },
    { icon: Cpu, title: "Architecture Recommendations", description: "Optimal tech stacks and database schemas suggested for maximum development speed and scalability." },
    { icon: MessageSquareCode, title: "Live Mentorship", description: "Real-time AI guidance during every hour of the build phase. Debugging and logic support 24/7." },
    { icon: Presentation, title: "Pitch Generator", description: "Compelling narratives and slide content generated based on your project's unique strengths." }
  ];

  return (
    <div className="min-h-screen bg-[#050508] text-white selection:bg-blue-500/30">
      {/* Navigation */}
      <Header/>
        

      {/* Hero Section */}
      <section className="pt-20 pb-32 text-center max-w-4xl mx-auto px-6">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 px-4 py-1 rounded-full text-xs font-semibold mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          Built for Winners
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">
          Everything You Need to Build a <span className="text-blue-500">Winning Hackathon Project</span>
        </h1>
        <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
          Our AI-powered agent provides real-time guidance to turn your vision into a prize-winning reality. From idea validation to the final pitch.
        </p>
        
        {/* Hero Visual */}
        <div className="relative w-full aspect-video rounded-3xl bg-gradient-to-b from-blue-600/20 to-transparent border border-white/10 overflow-hidden shadow-2xl">
          <div className="absolute inset-0 flex items-center justify-center opacity-50">
            {/* Replace with your actual image or SVG pattern */}
            <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500/20 via-transparent to-transparent"></div>
          </div>
        </div>
        
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold mb-2">Key Features</h2>
        <p className="text-gray-400 mb-12">Master every stage of the build with tools designed for speed and impact.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f, i) => <FeatureCard key={i} {...f} />)}
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h2 className="text-3xl font-bold mb-2">How It Works</h2>
        <p className="text-gray-400 mb-16">The journey from blank screen to winner's podium.</p>
        <div className="grid md:grid-cols-3 gap-12 relative">
          <Step icon={MousePointer2} title="Input Vision" desc="Define your project goals and requirements" />
          <Step icon={Layers} title="Refine Architecture" desc="Build a solid technical foundation with AI" />
          <Step icon={Trophy} title="Execute & Pitch" desc="Deliver a winning presentation to judges" />
        </div>
      </section>

      {/* Footer CTA */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-blue-900/40 to-indigo-900/40 border border-blue-500/30 rounded-[2rem] p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to win your next hackathon?</h2>
          <p className="text-gray-300 mb-10">Don't build alone. Get the AI mentor that high-performance teams trust.</p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <Button>Start Mentorship Session</Button>
            <Button variant="outline">View Demo</Button>
          </div>
          <p className="text-gray-500 text-xs mt-6 uppercase tracking-widest">Free for student teams & non-profit hackathons.</p>
        </div>
      </section>
    </div>
  );
};

const Step = ({ icon: Icon, title, desc }) => (
  <div className="flex flex-col items-center gap-4">
    <div className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/40">
      <Icon size={24} />
    </div>
    <h4 className="font-bold text-lg">{title}</h4>
    <p className="text-gray-400 text-sm max-w-[200px]">{desc}</p>
  </div>
);

export default LandingPage;