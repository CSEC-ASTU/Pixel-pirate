import { useState, useEffect } from 'react';
import { getProjectRoadmap, getMockProjectData } from '../services/api';


const useProjectData = (projectId) => {
  const [projectData, setProjectData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // Try to fetch from API (which currently returns mock data)
        const data = await getProjectRoadmap(projectId);
        setProjectData(data);
      } catch (err) {
        console.warn('API error, using mock data:', err);
        // Fallback to mock data
        setProjectData(getMockProjectData());
        setError('Could not connect to API. Showing demo data.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [projectId]);

  return { projectData, loading, error };
};

export default useProjectData;