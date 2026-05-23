'use client';

import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import About from '../components/About';
import Skills from '../components/Skills';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main className="relative bg-obsidian-black text-slate-100 selection:bg-cyan-500/20">
      {/* Floating Vision Pro Navigation Dock */}
      <Navbar />

      {/* Structured Sections */}
      <div className="relative z-10 space-y-12 md:space-y-20">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Contact />
      </div>
    </main>
  );
}
