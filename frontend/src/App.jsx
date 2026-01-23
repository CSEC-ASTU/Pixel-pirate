import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Analyzed from './pages/Analyzed';
import LandingPage from './pages/LandingPage';

function App() {
  // In a real app, you'd get this from route params or context
  const projectId = 'demo-project'; // or get from URL params
  
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/analyzed" element={<Analyzed projectId={projectId} />} />
        <Route path="/analyzed/:projectId" element={<Analyzed />} />
      </Routes>
    </Router>
  );
}

export default App;