'use client';

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Loader from '../components/Loader';

// Code-split heavy below-the-fold content modules to optimize initial boot and exit transitions
const Projects = dynamic(() => import('../components/Projects'), { ssr: true });
const About = dynamic(() => import('../components/About'), { ssr: true });
const Skills = dynamic(() => import('../components/Skills'), { ssr: true });
const Contact = dynamic(() => import('../components/Contact'), { ssr: true });

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <main className="relative bg-obsidian-black text-slate-100 selection:bg-cyan-500/20">
      {/* Immersive Symmetric Split Loader */}
      <Loader onComplete={() => setLoaded(true)} />

      {/* Orchestrate synchronized fade-in only after loaders exit wipe completes */}
      <AnimatePresence>
        {loaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <Navbar />

            <div className="relative z-10 space-y-12 md:space-y-20">
              <Hero />
              <Projects />
              <About />
              <Skills />
              <Contact />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
