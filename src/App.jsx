import React from 'react';
import Hero from './components/sections/Hero';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Services from './components/sections/Services';
import Timeline from './components/sections/Timeline';
import Achievements from './components/sections/Achievements';
import CustomCursor from './components/ui/CustomCursor';
import { useLenis } from './hooks/useLenis';

export default function App() {
  useLenis();

  return (
    <div className="relative min-h-screen bg-[#050816] text-white antialiased">
      <CustomCursor />
      <Hero />
      <Skills />
      <Achievements />
      <Services />
      <Projects />
      <Timeline />
    </div>
  );
}