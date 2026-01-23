import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { analyzeProjectIdea } from '../service/api';

import Header from '../components/dashBoard/Header';
import SidebarLeft from '../components/dashBoard/SidebarLeft';
import SidebarRight from '../components/dashBoard/SidebarRight';
import ChatStream from '../components/dashBoard/ChatStream';
import HistoryPanel from '../components/dashBoard/HistoryPanel';

export default function Dashboard() {
  const location = useLocation();
  const scrollRef = useRef(null);

  // --- STATE MANAGEMENT ---
  const [description, setDescription] = useState('');
  const [userInput, setUserInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState(null);
  const [chatHistory, setChatHistory] = useState([]);
  const [step, setStep] = useState(0); 
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // 1. Persistent Sessions State (Loads from Browser Storage)
  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('mentor_v1_sessions');
    return saved ? JSON.parse(saved) : [];
  });

  // 2. Sync State to Storage whenever it changes
  useEffect(() => {
    localStorage.setItem('mentor_v1_sessions', JSON.stringify(sessions));
  }, [sessions]);

  // 3. Auto-scroll logic
  useEffect(() => { 
    scrollRef.current?.scrollIntoView({ behavior: "smooth" }); 
  }, [chatHistory, loading]);

  // 4. Catch data from Home Hero
  useEffect(() => {
    if (location.state?.initialIdea) {
      setDescription(location.state.initialIdea);
      handleStartAnalysis(location.state.initialIdea);
    }
  }, [location]);

  // --- LOGIC: START NEW WORK ---
  const handleNewSession = () => {
    setDescription('');
    setAnalysisResult(null);
    setChatHistory([]);
    setStep(0);
    setIsHistoryOpen(false);
  };

  // --- LOGIC: LOAD SAVED WORK ---
  const loadSession = (session) => {
    setDescription(session.description);
    setAnalysisResult(session.result);
    setChatHistory(session.chatHistory);
    setStep(4);
    setIsHistoryOpen(false);
  };

  // --- LOGIC: RUN AI ANALYSIS ---
  const handleStartAnalysis = async (textToUse) => {
    const finalDesc = textToUse || description;
    if (!finalDesc.trim() || loading) return;
    
    setLoading(true); setStep(1); setChatHistory([]); setAnalysisResult(null);

    try {
      // Simulate UI transitions
      setTimeout(() => setStep(2), 800);
      setTimeout(() => setStep(3), 1600);

      const response = await analyzeProjectIdea(finalDesc);
      
      setTimeout(() => {
        const resultData = response.analysis;
        const mentorIntro = { 
          role: 'mentor', 
          type: 'analysis',
          content: `I've analyzed your project. I recommend focusing on ${resultData.complexity}.`,
          data: resultData,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setAnalysisResult(resultData);
        setChatHistory([mentorIntro]);
        setLoading(false);
        setStep(4);

        // --- AUTO-SAVE NEW SESSION ---
        const newSession = {
          id: Date.now(),
          title: finalDesc.slice(0, 25) + "...",
          description: finalDesc,
          result: resultData,
          chatHistory: [mentorIntro],
          date: new Date().toLocaleDateString()
        };
        setSessions(prev => [newSession, ...prev]);
      }, 2500);
    } catch (err) {
      setLoading(false); setStep(0);
    }
  };

  // --- LOGIC: CHAT ---
  const handleSendMessage = () => {
    if (!userInput.trim()) return;
    const userMsg = { role: 'user', content: userInput, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
    setChatHistory(prev => [...prev, userMsg]);
    setUserInput('');
    // Mock response logic would go here
  };

  return (
    <div className="h-screen w-full bg-[#020617] flex flex-col overflow-hidden relative">
      <Header 
        sessionCount={sessions.length}
        onOpenHistory={() => setIsHistoryOpen(true)}
        onNewSession={handleNewSession}
      />
      
      <main className="flex flex-1 overflow-hidden relative z-10">
        <SidebarLeft 
          description={description} 
          setDescription={setDescription} 
          onAnalyze={() => handleStartAnalysis()} 
          loading={loading} 
        />
        <ChatStream 
          chatHistory={chatHistory} 
          loading={loading} 
          userInput={userInput} 
          setUserInput={setUserInput} 
          onSendMessage={handleSendMessage} 
          scrollRef={scrollRef} 
        />
        <SidebarRight step={step} analysisResult={analysisResult} />
      </main>

      <HistoryPanel 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
        sessions={sessions} 
        onLoad={loadSession}
      />
    </div>
  );
}