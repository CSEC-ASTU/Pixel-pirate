import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  CheckCircle, 
  Clock, 
  Download, 
  FileText, 
  Play,
  Server,
  Sparkles
} from 'lucide-react';

// Import from barrel exports
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui';
import { Button } from '../components/ui';
import { 
  StatsCard, 
  FeatureList, 
  TimelineItem, 
  ArchitectureCard 
} from '../components/dashboard';

import DatabaseIcon from '../components/ui/DatabaseIcon';

// Mock data (keep your existing mock data)
const mockBackendData = {
  projectName: "AI Hackathon Assistant",
  mvpFeatures: {
    mustHave: [
      { id: 1, name: "Core AI analysis engine integration", completed: true },
      { id: 2, name: "Responsive project dashboard", completed: true },
      { id: 3, name: "PDF export for finalized plans", completed: false },
      { id: 4, name: "User authentication (Supabase/Auth0)", completed: true }
    ],
    niceToHave: [
      { id: 5, name: "Real-time team collaboration chat" },
      { id: 6, name: "Multi-language pitch translation" },
      { id: 7, name: "Custom styling themes" }
    ]
  },
  architecture: [
    { component: "FRONTEND", tech: "Next.js + Tailwind", icon: "Layout" },
    { component: "BACKEND", tech: "Node.js (Serverless)", icon: "Server" },
    { component: "DATABASE", tech: "Supabase (PostgreSQL)", icon: "DatabaseIcon" },
    { component: "AI ENGINE", tech: "OpenAI GPT-4o", icon: "Sparkles" }
  ],
  timeline: [
    { hours: "0 - 6 Hours", title: "SETUP & CORE LOGIC", description: "Initialize repo, configure auth, and build the basic AI prompt wrapper.", completed: true, progress: 100 },
    { hours: "6 - 12 Hours", title: "FRONTEND DEVELOPMENT", description: "Build dashboard UI and implement responsive components.", completed: true, progress: 100 },
    { hours: "12 - 18 Hours", title: "BACKEND INTEGRATION", description: "Connect API endpoints and implement authentication.", completed: false, progress: 75 },
    { hours: "18 - 24 Hours", title: "TESTING & POLISH", description: "Final testing, bug fixes, and deployment preparation.", completed: false, progress: 30 }
  ],
  stats: {
    completedTasks: 6,
    totalTasks: 10,
    hoursRemaining: 8,
    projectHealth: "Good"
  }
};

// Icon mapping component
const IconComponent = ({ iconName, ...props }) => {
  // Import Lucide icons dynamically
  const icons = {
    Layout: require('lucide-react').Layout,
    Server: require('lucide-react').Server,
    Sparkles: require('lucide-react').Sparkles,
    CheckCircle: require('lucide-react').CheckCircle,
    // Add more icons as needed
  };
  
  const Icon = icons[iconName];
  return Icon ? <Icon {...props} /> : null;
};

const Analyzed = () => {
  const [projectData, setProjectData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setProjectData(mockBackendData);
      setLoading(false);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  const handleExportPDF = async () => {
    setExporting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    alert("PDF exported successfully!");
    setExporting(false);
  };

  const handlePreviewDemo = () => {
    alert("Redirecting to demo...");
  };

  const handleStartNewIdea = () => {
    alert("Starting new project...");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] text-slate-200 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-slate-400">Loading project roadmap...</p>
        </div>
      </div>
    );
  }

  const { stats, mvpFeatures, architecture, timeline } = projectData;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 px-6 md:px-12 py-6">
      {/* Header */}
      <header className="max-w-7xl mx-auto mb-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-100">
              Project Roadmap & MVP Finalized
            </h1>
            <p className="text-slate-400 mt-3 text-lg">
              Your AI-generated blueprint for hackathon success.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-base font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <CheckCircle className="w-5 h-5 mr-2" />
              {stats.projectHealth} Health
            </span>
            <div className="text-base text-slate-400 flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              {stats.hoursRemaining}h remaining
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <StatsCard
            title="Completed Tasks"
            value={`${stats.completedTasks}/${stats.totalTasks}`}
            icon={CheckCircle}
            progress={(stats.completedTasks / stats.totalTasks) * 100}
          />
          <StatsCard
            title="Hours Remaining"
            value={`${stats.hoursRemaining}h`}
            icon={Clock}
          />
          <StatsCard
            title="Must-Have Features"
            value={`${mvpFeatures.mustHave.filter(f => f.completed).length}/${mvpFeatures.mustHave.length}`}
            icon={Sparkles}
          />
          <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl border border-slate-800 p-6 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Project Health</p>
                <h3 className="text-2xl font-bold text-slate-100">{stats.projectHealth}</h3>
              </div>
              <div className={`w-3 h-3 rounded-full ${stats.projectHealth === 'Good' ? 'bg-emerald-500' : 'bg-yellow-500'}`} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Final MVP Definition
                </CardTitle>
              </CardHeader>
              <CardContent>
                <FeatureList 
                  mustHave={mvpFeatures.mustHave}
                  niceToHave={mvpFeatures.niceToHave}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Build Timeline
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {timeline.map((item, index) => (
                  <TimelineItem key={index} {...item} />
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Server className="w-5 h-5" />
                  Recommended Architecture
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {architecture.map((item, index) => (
                    <ArchitectureCard
                      key={index}
                      component={item.component}
                      tech={item.tech}
                      icon={item.icon === 'DatabaseIcon' ? DatabaseIcon : 
                            (props) => <IconComponent iconName={item.icon} {...props} />}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="space-y-6 pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-100 text-xl">START NEW IDEA</h3>
                    <p className="text-slate-400">Begin a fresh project blueprint</p>
                  </div>
                  <Button 
                    onClick={handleStartNewIdea}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500"
                  >
                    <Sparkles className="w-4 h-4 mr-2" />
                    Start New
                  </Button>
                </div>

                <div className="border-t border-slate-800 pt-6">
                  <div className="flex gap-4">
                    <Button 
                      variant="outline"
                      onClick={handlePreviewDemo}
                      className="flex-1"
                    >
                      <Play className="w-4 h-4 mr-2" />
                      Preview Demo
                    </Button>
                    <Button 
                      onClick={handleExportPDF}
                      disabled={exporting}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600"
                    >
                      {exporting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Exporting...
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4 mr-2" />
                          Export Plan (PDF)
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tech Stack Info */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 border border-slate-700 text-white rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white/10 rounded-lg">
                  <Server className="w-6 h-6 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-100">Tech Stack</h3>
                  <p className="text-sm text-slate-400">Powered by modern tools</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                  <p className="text-sm text-slate-400">Frontend</p>
                  <p className="font-semibold text-slate-100">React + Tailwind</p>
                </div>
                <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                  <p className="text-sm text-slate-400">Icons</p>
                  <p className="font-semibold text-slate-100">Lucide</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Analyzed;