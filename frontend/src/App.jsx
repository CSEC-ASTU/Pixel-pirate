import React, { useState } from 'react';
import { analyzeProjectIdea } from './service/api';

function App() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await analyzeProjectIdea({ title, description });
      setResult(data.analysis);
    } catch (err) {
      alert("Failed to connect to backend!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '40px', fontFamily: 'sans-serif' }}>
      <h1>🏴‍☠️ Pixel Pirate Mentor</h1>
      <form onSubmit={handleSubmit}>
        <input 
          placeholder="Project Title" 
          onChange={(e) => setTitle(e.target.value)} 
          style={{ display: 'block', marginBottom: '10px', width: '300px' }}
        />
        <textarea 
          placeholder="Describe your idea..." 
          onChange={(e) => setDescription(e.target.value)}
          style={{ display: 'block', marginBottom: '10px', width: '300px', height: '100px' }}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Analyzing...' : 'Get Mentor Advice'}
        </button>
      </form>

      {result && (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '20px' }}>
          <h3>Mentor Analysis:</h3>
          <p><strong>Complexity:</strong> {result.complexity}</p>
          <p><strong>Feasibility:</strong> {result.feasibility}</p>
          <h4>Suggested MVP:</h4>
          <ul>
            {result.mvp_features.map((f, i) => <li key={i}>{f}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;