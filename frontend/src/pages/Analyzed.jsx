import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  CheckCircle, 
  Clock, 
  Download, 
  FileText, 
  Play,
  Server,
  Sparkles,
  Layout,
  Database,
  ChevronRight,
  AlertCircle
} from 'lucide-react';

// Import shadcn components
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

// Mock data - updated with more detailed timeline info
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
    { component: "FRONTEND", tech: "Next.js + Tailwind", icon: Layout },
    { component: "BACKEND", tech: "Node.js (Serverless)", icon: Server },
    { component: "DATABASE", tech: "Supabase (PostgreSQL)", icon: Database },
    { component: "AI ENGINE", tech: "OpenAI GPT-4o", icon: Sparkles }
  ],
  timeline: [
    { 
      hours: "0 - 6 Hours", 
      title: "SETUP & CORE LOGIC", 
      description: "Initialize repo, configure auth, and build the basic AI prompt wrapper.", 
      completed: true, 
      progress: 100,
      tasks: [
        { name: "Initialize Next.js project", completed: true },
        { name: "Set up Tailwind CSS", completed: true },
        { name: "Create basic AI prompt wrapper", completed: true },
        { name: "Configure authentication", completed: true }
      ]
    },
    { 
      hours: "6 - 12 Hours", 
      title: "FRONTEND DEVELOPMENT", 
      description: "Build dashboard UI and implement responsive components.", 
      completed: true, 
      progress: 100,
      tasks: [
        { name: "Build dashboard layout", completed: true },
        { name: "Create card components", completed: true },
        { name: "Implement responsive design", completed: true },
        { name: "Add interactive elements", completed: true }
      ]
    },
    { 
      hours: "12 - 18 Hours", 
      title: "BACKEND INTEGRATION", 
      description: "Connect API endpoints and implement authentication.", 
      completed: false, 
      progress: 75,
      tasks: [
        { name: "Set up API routes", completed: true },
        { name: "Connect to Supabase", completed: true },
        { name: "Implement authentication logic", completed: true },
        { name: "Test API endpoints", completed: false }
      ]
    },
    { 
      hours: "18 - 24 Hours", 
      title: "TESTING & POLISH", 
      description: "Final testing, bug fixes, and deployment preparation.", 
      completed: false, 
      progress: 30,
      tasks: [
        { name: "Run unit tests", completed: false },
        { name: "Fix UI bugs", completed: true },
        { name: "Optimize performance", completed: false },
        { name: "Prepare deployment", completed: false }
      ]
    }
  ],
  stats: {
    completedTasks: 6,
    totalTasks: 10,
    hoursRemaining: 8,
    projectHealth: "Good",
    currentPhase: 3 // 0-indexed
  }
};

// Custom StatsCard component
const StatsCard = ({ title, value, icon: Icon, progress, color }) => (
  <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-slate-700 transition-colors">
    <CardContent className="pt-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <h3 className="text-2xl font-bold text-slate-100">{value}</h3>
        </div>
        {Icon && <Icon className="w-8 h-8" style={{ color }} />}
      </div>
      {progress !== undefined && (
        <div className="mt-4">
          <Progress 
            value={progress} 
            className="h-2 bg-slate-800"
            style={{
              backgroundColor: `rgba(30, 41, 59, 0.5)`,
              '--progress-color': color
            }}
          />
        </div>
      )}
    </CardContent>
  </Card>
);

// FeatureList component
const FeatureList = ({ mustHave, niceToHave }) => (
  <div className="space-y-6">
    <div>
      <h3 className="font-semibold text-slate-300 mb-3 flex items-center gap-2 text-sm">
        <CheckCircle className="w-4 h-4 text-emerald-500" />
        MUST-HAVE FEATURES
      </h3>
      <ul className="space-y-2">
        {mustHave.map((feature) => (
          <li key={feature.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/30 border border-slate-700/30">
            <CheckCircle className="w-4 h-4 text-slate-400 flex-shrink-0" />
            <span className="flex-1 text-slate-300 text-sm">{feature.name}</span>
            {feature.completed ? (
              <Badge 
                variant="default" 
                className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20"
              >
                Completed
              </Badge>
            ) : (
              <Badge 
                variant="outline" 
                className="text-slate-400 border-slate-600"
              >
                Pending
              </Badge>
            )}
          </li>
        ))}
      </ul>
    </div>

    <div>
      <h3 className="font-semibold text-slate-300 mb-3 flex items-center gap-2 text-sm">
        <Sparkles className="w-4 h-4 text-purple-500" />
        NICE-TO-HAVE (POST-HACKATHON)
      </h3>
      <ul className="space-y-2">
        {niceToHave.map((feature) => (
          <li key={feature.id} className="flex items-center gap-3 p-3 rounded-lg border border-dashed border-slate-700/50">
            <Sparkles className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <span className="text-slate-400 text-sm">{feature.name}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

// Enhanced TimelineItem with task breakdown
const TimelineItem = ({ hours, title, description, progress, completed, tasks, isCurrent }) => {
  const getProgressColor = (progress) => {
    if (progress === 100) return '#10B981'; // emerald
    if (progress >= 75) return '#3B82F6'; // blue
    if (progress >= 50) return '#F59E0B'; // amber
    if (progress >= 25) return '#F97316'; // orange
    return '#EF4444'; // red
  };

  const getPhaseColor = (index) => {
    const colors = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B'];
    return colors[index] || '#6B7280';
  };

  const progressColor = getProgressColor(progress);
  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;

  return (
    <div className={`border-l-2 pl-4 relative ${isCurrent ? 'border-blue-500' : 'border-slate-700/50'}`}>
      <div 
        className={`absolute -left-2 top-0 w-4 h-4 rounded-full border-4 border-slate-900 ${isCurrent ? 'animate-pulse' : ''}`}
        style={{ backgroundColor: completed ? '#10B981' : progressColor }}
      />
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-slate-300 text-sm">{hours}</p>
            {isCurrent && (
              <Badge variant="outline" className="text-xs bg-blue-500/10 text-blue-400 border-blue-500/20">
                Current Phase
              </Badge>
            )}
          </div>
          <p className="font-bold text-slate-100 text-base">{title}</p>
          <p className="text-sm text-slate-400 mt-1 line-clamp-2">{description}</p>
        </div>
        <div className="flex items-center gap-3 mt-1 sm:mt-0">
          <div className="w-32">
            <Progress 
              value={progress} 
              className="h-2"
              style={{
                backgroundColor: `rgba(30, 41, 59, 0.5)`,
                '--progress-color': progressColor
              }}
            />
          </div>
          <span 
            className="text-sm font-medium min-w-[40px]"
            style={{ color: progressColor }}
          >
            {progress}%
          </span>
          {completed && <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />}
        </div>
      </div>

      {/* Task breakdown */}
      <div className="mt-3 space-y-2">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <span>Tasks: {completedTasks}/{totalTasks} completed</span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: progressColor }}></div>
            {progress === 100 ? 'Complete' : progress >= 50 ? 'On Track' : 'Needs Attention'}
          </span>
        </div>
        
        <div className="flex flex-wrap gap-1">
          {tasks.map((task, index) => (
            <TooltipProvider key={index}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div 
                    className={`w-6 h-2 rounded-sm transition-all hover:scale-110 cursor-pointer ${
                      task.completed ? 'bg-emerald-500' : 'bg-slate-700'
                    }`}
                    style={{
                      backgroundColor: task.completed ? '#10B981' : '#334155',
                      opacity: task.completed ? 1 : 0.5
                    }}
                  />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="text-xs">{task.name} - {task.completed ? 'Completed' : 'Pending'}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>
        
        <div className="grid grid-cols-2 gap-2 mt-2">
          {tasks.map((task, index) => (
            <div key={index} className="flex items-center gap-1">
              <div 
                className={`w-2 h-2 rounded-full ${task.completed ? 'bg-emerald-500' : 'bg-slate-600'}`}
              />
              <span className="text-xs text-slate-400 truncate">{task.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ArchitectureCard component
const ArchitectureCard = ({ component, tech, icon: Icon }) => (
  <Card className="bg-gradient-to-br from-slate-800/30 to-slate-900/30 border-slate-700/50 hover:border-slate-600 transition-colors">
    <CardContent className="p-4">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-blue-500/10 rounded-lg">
          <Icon className="w-5 h-5 text-blue-400" />
        </div>
        <span className="font-mono text-xs font-semibold text-slate-300">
          {component}
        </span>
      </div>
      <p className="text-slate-100 font-medium text-sm">{tech}</p>
    </CardContent>
  </Card>
);

// Progress Timeline Visualization
const ProgressTimeline = ({ timeline, currentPhase }) => {
  const totalPhases = timeline.length;
  
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-slate-300">Overall Progress Timeline</h3>
        <div className="flex items-center gap-2 text-sm text-slate-400">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            <span>Completed</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span>Current</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-slate-700"></div>
            <span>Upcoming</span>
          </div>
        </div>
      </div>
      
      <div className="relative">
        {/* Background line */}
        <div className="absolute left-0 right-0 top-1/2 h-1 bg-slate-800/50 -translate-y-1/2"></div>
        
        {/* Progress line */}
        <div 
          className="absolute left-0 top-1/2 h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-slate-800/50 -translate-y-1/2 transition-all duration-500"
          style={{ 
            width: `${(currentPhase + 0.5) / totalPhases * 100}%`,
            background: `linear-gradient(to right, #10B981, #3B82F6 ${(currentPhase / totalPhases) * 100}%, #1E293B)`
          }}
        ></div>
        
        {/* Phase indicators */}
        <div className="flex justify-between relative">
          {timeline.map((phase, index) => {
            const isCompleted = phase.completed;
            const isCurrent = index === currentPhase;
            const isUpcoming = index > currentPhase;
            
            let color = '#1E293B'; // slate-800
            if (isCompleted) color = '#10B981'; // emerald
            if (isCurrent) color = '#3B82F6'; // blue
            if (isUpcoming) color = '#475569'; // slate-600
            
            return (
              <div key={index} className="flex flex-col items-center relative z-10">
                <div 
                  className={`w-8 h-8 rounded-full border-4 border-slate-900 flex items-center justify-center mb-2 ${isCurrent ? 'animate-pulse' : ''}`}
                  style={{ backgroundColor: color }}
                >
                  {isCompleted && <CheckCircle className="w-4 h-4 text-white" />}
                  {isCurrent && <div className="w-3 h-3 rounded-full bg-white"></div>}
                  {isUpcoming && <div className="w-2 h-2 rounded-full bg-slate-400"></div>}
                </div>
                <span className="text-xs text-slate-300 font-medium text-center max-w-[80px]">
                  {phase.title.split(' ')[0]}
                </span>
                <span className="text-xs text-slate-500 mt-1">
                  {phase.hours.split(' ')[0]}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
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
    <div className="min-h-screen bg-[#020617] text-slate-200 px-4 md:px-8 py-4 md:py-6">
      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      
      <div className="relative z-10">
        {/* Header */}
        <header className="max-w-7xl mx-auto mb-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-100">
                Project Roadmap & MVP Finalized
              </h1>
              <p className="text-slate-400 mt-2 text-base">
                Your AI-generated blueprint for hackathon success.
              </p>
            </div>
            <div className="flex items-center gap-3 mt-2 md:mt-0">
              <Badge 
                variant="outline" 
                className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
              >
                <CheckCircle className="w-3 h-3 mr-1" />
                {stats.projectHealth} Health
              </Badge>
              <div className="text-sm text-slate-400 flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {stats.hoursRemaining}h remaining
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto">
          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatsCard
              title="Completed Tasks"
              value={`${stats.completedTasks}/${stats.totalTasks}`}
              icon={CheckCircle}
              progress={(stats.completedTasks / stats.totalTasks) * 100}
              color="#10B981"
            />
            <StatsCard
              title="Hours Remaining"
              value={`${stats.hoursRemaining}h`}
              icon={Clock}
              color="#F59E0B"
            />
            <StatsCard
              title="Must-Have Features"
              value={`${mvpFeatures.mustHave.filter(f => f.completed).length}/${mvpFeatures.mustHave.length}`}
              icon={Sparkles}
              progress={(mvpFeatures.mustHave.filter(f => f.completed).length / mvpFeatures.mustHave.length) * 100}
              color="#8B5CF6"
            />
            <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-slate-700">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">Current Phase</p>
                    <h3 className="text-2xl font-bold text-slate-100">
                      {timeline[stats.currentPhase]?.title.split(' ')[0] || 'Setup'}
                    </h3>
                  </div>
                  <div className={`w-3 h-3 rounded-full animate-pulse`} style={{ backgroundColor: '#3B82F6' }} />
                </div>
                <div className="mt-4 text-sm text-slate-400">
                  {timeline[stats.currentPhase]?.hours || '0-6 Hours'}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Progress Timeline Visualization */}
          <ProgressTimeline timeline={timeline} currentPhase={stats.currentPhase} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-6">
              <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-100 text-lg">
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

              <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-100 text-lg">
                    <Calendar className="w-5 h-5" />
                    Build Timeline & Task Breakdown
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {timeline.map((item, index) => (
                    <TimelineItem 
                      key={index}
                      {...item}
                      isCurrent={index === stats.currentPhase}
                    />
                  ))}
                </CardContent>
              </Card>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-slate-700">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-slate-100 text-lg">
                    <Server className="w-5 h-5" />
                    Recommended Architecture
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {architecture.map((item, index) => (
                      <ArchitectureCard
                        key={index}
                        component={item.component}
                        tech={item.tech}
                        icon={item.icon}
                      />
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-slate-900/50 border-slate-800 backdrop-blur-sm hover:border-slate-700">
                <CardContent className="space-y-4 pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-100 text-base">START NEW IDEA</h3>
                      <p className="text-slate-400 text-sm">Begin a fresh project blueprint</p>
                    </div>
                    <Button 
                      onClick={handleStartNewIdea}
                      size="sm"
                      className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500"
                    >
                      <Sparkles className="w-3 h-3 mr-1" />
                      Start New
                    </Button>
                  </div>

                  <div className="border-t border-slate-800 pt-4">
                    <div className="flex gap-3">
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={handlePreviewDemo}
                        className="flex-1 border-slate-700 text-slate-300 hover:bg-slate-800/30 hover:border-slate-600"
                      >
                        <Play className="w-3 h-3 mr-1" />
                        Preview Demo
                      </Button>
                      <Button 
                        onClick={handleExportPDF}
                        disabled={exporting}
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600"
                      >
                        {exporting ? (
                          <>
                            <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-white mr-1"></div>
                            Exporting...
                          </>
                        ) : (
                          <>
                            <Download className="w-3 h-3 mr-1" />
                            Export (PDF)
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Tech Stack Info */}
              <Card className="bg-gradient-to-br from-slate-900 to-slate-800 border-slate-700">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 bg-white/10 rounded-lg">
                      <Server className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-100 text-base">Tech Stack</h3>
                      <p className="text-xs text-slate-400">Powered by modern tools</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                      <p className="text-xs text-slate-400">Frontend</p>
                      <p className="font-semibold text-slate-100 text-sm">React + Tailwind</p>
                    </div>
                    <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                      <p className="text-xs text-slate-400">Icons</p>
                      <p className="font-semibold text-slate-100 text-sm">Lucide</p>
                    </div>
                    <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                      <p className="text-xs text-slate-400">UI Components</p>
                      <p className="font-semibold text-slate-100 text-sm">shadcn/ui</p>
                    </div>
                    <div className="bg-white/5 p-2 rounded-lg border border-white/10">
                      <p className="text-xs text-slate-400">Backend</p>
                      <p className="font-semibold text-slate-100 text-sm">FastAPI</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Analyzed;