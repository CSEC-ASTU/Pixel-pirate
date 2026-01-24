import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./Pages/AboutPage";
import Feature from "./Pages/Features";
import Analyzed from "./pages/Analyzed";
import Templates from "./pages/Templates";

function App() {
  return (
    // We wrap everything in the "dark" class here so both pages share the dark theme
    <div className="dark"> 
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Feature />} />
          <Route path="/about" element={<About />} />
          <Route path="/analyzed" element={<Analyzed />} />
          <Route path="/templates" element={<Templates />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
