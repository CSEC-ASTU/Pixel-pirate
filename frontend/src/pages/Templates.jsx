import React from 'react';
import { 
  CirclePlus, 
  Lightbulb, 
  GitGraph, 
  Presentation,
  Brain,
  GraduationCap,
  Leaf,
  Landmark
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// Import components
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import TabsNavigation from '@/components/layout/TabsNavigation';
import FilterChips from '@/components/dashboard/FilterChips';
import TemplateCard from '@/components/dashboard/TemplateCard';
import ProposeCard from '@/components/dashboard/ProposeCard';

// Mock data - Updated with correct Lucide icons
const templateCards = [
  {
    id: 1,
    title: "AI-Powered SaaS Hub",
    category: "AI/ML",
    categoryIcon: Brain, // Changed from Psychology
    riskLevel: "Med Risk",
    riskColor: "yellow",
    description: "Problem: Fragmented LLM tools make workflows messy. MVP: A unified API wrapper with custom prompt library.",
    stack: "OpenAI, LangChain, Next.js",
    mvp: "Auth + Prompt Storage + Proxy API",
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Campus Market Connect",
    category: "EdTech",
    categoryIcon: GraduationCap, // Changed from School
    riskLevel: "Low Risk",
    riskColor: "emerald",
    description: "Problem: Excessive student waste during move-out. MVP: Peer-to-peer marketplace with verified campus ID auth.",
    stack: "React Native, Supabase, Expo",
    mvp: "Listings + Chat + Student Email Auth",
    imageUrl: "https://images.unsplash.com/photo-1523240715630-991f2e810ca0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "GreenTrace IoT",
    category: "Sustainability",
    categoryIcon: Leaf, // Changed from Eco
    riskLevel: "High Risk",
    riskColor: "rose",
    description: "Problem: Opaque supply chain carbon footprints. MVP: Real-time logistics tracking and carbon dashboard.",
    stack: "Python, IoT APIs, InfluxDB",
    mvp: "Sensor Data ingestion + Visualization",
    imageUrl: "https://images.unsplash.com/photo-1506012787146-f92b2d7d6d96?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "Micro-Lending Dao",
    category: "FinTech",
    categoryIcon: Landmark, // Changed from AccountBalance
    riskLevel: "Med Risk",
    riskColor: "yellow",
    description: "Problem: Lack of credit for unbanked gig workers. MVP: Smart contract based lending pool with basic UI.",
    stack: "Solidity, Polygon, Web3.js",
    mvp: "Wallet Connect + Deposit/Borrow UI",
    imageUrl: "https://images.unsplash.com/photo-1621504450181-5d356f63d3ee?auto=format&fit=crop&q=80&w=800"
  }
];

const filterChips = [
  "All Domains",
  "AI/ML",
  "FinTech",
  "EdTech",
  "HealthTech",
  "Sustainability"
];

const tabs = [
  { name: "Project Ideas", icon: Lightbulb, active: true },
  { name: "Architecture", icon: GitGraph }, // Changed from AccountTree
  { name: "Pitch & Demo", icon: Presentation } // Changed from PresentToAll
];

const getRiskBadgeStyles = (color) => {
  const styles = {
    yellow: "bg-yellow-500/10 text-yellow-600 border-yellow-500/20",
    emerald: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
    rose: "bg-rose-500/10 text-rose-600 border-rose-500/20"
  };
  return styles[color] || styles.yellow;
};

const Templates = () => {
  return (
    <div className="w-full bg-slate-50 dark:bg-[#0f0f1a] text-slate-900 dark:text-white">
      <Navbar />

      <main className="max-w-[90%] mx-auto px-6 py-10">
        {/* Page Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-black tracking-tight mb-2">Hackathon-Ready Templates</h1>
            <p className="text-slate-500 dark:text-[#9d9db9] text-lg leading-relaxed">
              Stop brainstorming, start building. Select a production-tested blueprint to jumpstart your project MVP within hours.
            </p>
          </div>
          <Button variant="outline" className="border-slate-200 dark:border-[#282839] dark:bg-[#282839] hover:bg-slate-100 dark:hover:bg-[#34344d]">
            <CirclePlus className="w-4 h-4 mr-2" />
            Propose Custom Idea
          </Button>
        </div>

        <TabsNavigation tabs={tabs} />
        <FilterChips filterChips={filterChips} />

        {/* Project Ideas Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templateCards.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              getRiskBadgeStyles={getRiskBadgeStyles}
            />
          ))}
          <ProposeCard />
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Templates;