import React, { useState } from 'react';
import ScrollToTop from './ScrollToTop';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Education from './pages/Education';
import Experience from './pages/Experience';
import Contact from './pages/Contact';
import Header from './components/Header';
import Footer from './components/Footer';
import Welcome from './pages/Welcome';

function App() {
  const [showHeaderFooter, setShowHeaderFooter] = useState(true);

  return (
    <div className="min-h-screen bg-[#0b1220] text-white">
      <ScrollToTop />
      {showHeaderFooter && <Header />}
      <Routes>
        <Route path="/" element={<Welcome setShowHeaderFooter={setShowHeaderFooter} />} />
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/education" element={<Education />} />
        <Route path="/experience" element={<Experience />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      {showHeaderFooter && <Footer />}
    </div>
  );
}

export default App;
