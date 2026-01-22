import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api/v1/agent';

export const analyzeProjectIdea = async (projectData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/analyze`, projectData);
    return response.data;
  } catch (error) {
    console.error("Error connecting to Mentor API:", error);
    throw error;
  }
};