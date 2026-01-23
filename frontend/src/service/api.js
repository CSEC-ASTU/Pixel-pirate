/**
 * Mock Service to simulate AI Analysis
 * Replace this with a real fetch call when your backend is ready.
 */
export const analyzeProjectIdea = async (formData) => {
  // Simulate network delay (2 seconds)
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // This is a "fake" response that looks like what an AI would return
  return {
    analysis: {
      complexity: "Medium (Scalable Architecture)",
      mvp_features: [
        "Core AI Analysis Engine",
        "Interactive Dashboard UI",
        "Project Roadmap Generator",
        "Basic Export to PDF"
      ],
      cuts: [
        "Multi-language support",
        "Real-time team collaboration",
        "Mobile App version"
      ],
      technical_risk: 75,
      feasibility_score: 90
    }
  };
};