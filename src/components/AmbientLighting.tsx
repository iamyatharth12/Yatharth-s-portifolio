'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { usePerformanceTier } from '../hooks/usePerformanceTier';

export default function AmbientLighting() {
  const tier = usePerformanceTier();

  if (tier === 'LOW') {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-black">
        {/* Subtle Static Ambient Lights */}
        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] rounded-full bg-indigo-950/15 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] rounded-full bg-purple-950/10 blur-[120px]" />
        {/* Vignette fallback */}
        <div className="cinematic-vignette" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020205] select-none">
      {/* High-Contrast Drifting Indigo Core */}
      <motion.div
        animate={{
          x: [0, 80, -60, 0],
          y: [0, -100, 70, 0],
          scale: [1, 1.2, 0.95, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform' }}
        className="absolute top-[-25%] left-[-20%] w-[90vw] h-[90vw] rounded-full bg-gradient-to-tr from-indigo-950/20 via-indigo-900/25 to-transparent blur-[160px] md:blur-[240px]"
      />

      {/* Rich Violet Core Flare balanced for Asymmetry */}
      <motion.div
        animate={{
          x: [0, -90, 60, 0],
          y: [0, 90, -70, 0],
          scale: [1, 0.9, 1.15, 1],
        }}
        transition={{
          duration: 26,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform' }}
        className="absolute bottom-[-20%] right-[-15%] w-[85vw] h-[85vw] rounded-full bg-gradient-to-bl from-purple-950/20 via-violet-900/25 to-transparent blur-[160px] md:blur-[240px]"
      />

      {/* Direct speculative Cyan flare under the left-aligned hero typography */}
      <motion.div
        animate={{
          x: [0, 40, -40, 0],
          y: [0, 30, -30, 0],
          opacity: [0.15, 0.25, 0.15, 0.15],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform' }}
        className="absolute top-[15%] left-[5%] w-[55vw] h-[55vw] rounded-full bg-cyan-950/15 blur-[200px]"
      />

      {/* Cinematic Viewport Vignette */}
      <div className="cinematic-vignette" />
    </div>
  );
}
