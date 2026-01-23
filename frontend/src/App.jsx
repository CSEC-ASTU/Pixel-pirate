
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./Pages/AboutPage";
import Feature from "./Pages/Features";
import Analyzed  from "./pages/Analyzed";
import Templates from "./pages/Templates";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Feature />} />
        <Route path="/about" element={<About />} />
        <Route path="/about" element={<Analyzed />} />
        <Route path="/Templates" element={<Templates />} />
      </Routes>
    </Router>
  );
}

export default App;