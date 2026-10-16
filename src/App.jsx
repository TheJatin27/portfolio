import React from 'react';
import CustomCursor from './components/ui/CustomCursor';
import Navbar from './components/layout/Navbar';
import Hero from './components/sections/Hero';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Services from './components/sections/Services';
import Achievements from './components/sections/Achievements';
import Timeline from './components/sections/Timeline';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <div className="relative bg-[#0A0A0F] min-h-screen overflow-x-hidden">
      <CustomCursor />
      <Navbar />
      <main>
        <section id="home"><Hero /></section>
        <Projects />
        <Skills />
        <Services />
        <Achievements />
        <Timeline />
        <Contact />
      </main>
      <footer className="py-8 text-center text-xs font-mono text-zinc-600 border-t border-white/5">
        © 2025 Jatin Mishra — Built with React, Three.js & Framer Motion
      </footer>
    </div>
  );
}