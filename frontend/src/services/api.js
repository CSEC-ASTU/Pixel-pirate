import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/v1';

// Analyze project idea (for initial analysis)
export const analyzeProjectIdea = async (projectData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/agent/analyze`, projectData);
    return response.data;
  } catch (error) {
    console.error("Error connecting to Mentor API:", error);
    throw error;
  }
};

// Get project roadmap data (after analysis)
export const getProjectRoadmap = async (projectId) => {
  try {
    // This endpoint might not exist yet, so we'll use mock data
    // In production, uncomment this:
    // const response = await axios.get(`${API_BASE_URL}/project/${projectId}/roadmap`);
    // return response.data;
    
    // For now, return mock data
    return getMockProjectData();
  } catch (error) {
    console.error("Error fetching project roadmap:", error);
    // Fallback to mock data
    return getMockProjectData();
  }
};

// Export PDF
export const exportPDF = async (projectId) => {
  try {
    // This is a mock implementation
    // In production, you would call your backend:
    // const response = await axios.get(`${API_BASE_URL}/project/${projectId}/export-pdf`, {
    //   responseType: 'blob'
    // });
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Create a mock PDF download
    const blob = new Blob(['Mock PDF Content'], { type: 'application/pdf' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `project-roadmap-${projectId}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    
    return { success: true };
  } catch (error) {
    console.error("Error exporting PDF:", error);
    throw error;
  }
};

// Get mock data as fallback
export const getMockProjectData = () => {
  return {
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
};

// Stream URL for real-time mentorship
export const mentorStreamUrl = (projectData) => {
  const params = new URLSearchParams();
  params.set('title', projectData.title || '');
  params.set('description', projectData.description || '');
  params.set('team_size', String(projectData.team_size || 1));
  params.set('timebox_hours', String(projectData.timebox_hours || 24));
  if (projectData.skills?.length) params.set('skills', projectData.skills.join(','));
  if (projectData.constraints) params.set('constraints', projectData.constraints);
  return `http://localhost:8000/api/v1/stream/mentor?${params.toString()}`;
};

// For backward compatibility
export default {
  analyzeProjectIdea,
  getProjectRoadmap,
  exportPDF,
  getMockProjectData,
  mentorStreamUrl
};