import axios from 'axios';

// Ensure the URL matches your Swagger docs exactly
const API_BASE_URL = "http://127.0.0.1:8000/api/v1/agent";

export const analyzeProjectIdea = async (description) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/analyze`, {
      // These keys must match the ProjectIdea schema in your screenshot
      title: "New Session", 
      description: description,
      team_size: 1,
      skills: [] 
    });
    return response.data;
  } catch (error) {
    console.error("Frontend-Backend Link Error:", error);
    throw error;
  }
};