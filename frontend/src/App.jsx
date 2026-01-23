import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Feature from "./Pages/Features";
import About from "./Pages/AboutPage";



function App() {
  return (
    // We wrap everything in the "dark" class here so both pages share the dark theme
    <div className="dark"> 
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
        <Route path="/features" element={<Feature />} />
                  <Route path="/about" element={<About />} />


          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>
      </Router>
    </div>

  );
}

export default App;