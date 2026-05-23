'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { usePerformanceTier } from '../hooks/usePerformanceTier';

export default function AmbientLighting() {
  const tier = usePerformanceTier();

  if (tier === 'LOW') {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#020204]">
        {/* Subtle Static Hardware-Accelerated Ambient Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] bg-[radial-gradient(circle,rgba(99,102,241,0.06)_0%,transparent_70%)]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[70%] h-[70%] bg-[radial-gradient(circle,rgba(168,85,247,0.04)_0%,transparent_70%)]" />
        {/* Vignette fallback */}
        <div className="cinematic-vignette" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020204] select-none">
      {/* High-Performance Drifting Indigo Core (Gradients replace CPU-heavy filter blurs) */}
      <motion.div
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -80, 50, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform' }}
        className="absolute top-[-25%] left-[-20%] w-[90vw] h-[90vw] bg-[radial-gradient(circle,rgba(99,102,241,0.1)_0%,transparent_70%)]"
      />

      {/* Rich Violet Core Flare balanced for Asymmetry */}
      <motion.div
        animate={{
          x: [0, -70, 50, 0],
          y: [0, 70, -50, 0],
          scale: [1, 0.95, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform' }}
        className="absolute bottom-[-20%] right-[-15%] w-[85vw] h-[85vw] bg-[radial-gradient(circle,rgba(139,92,246,0.07)_0%,transparent_70%)]"
      />

      {/* Direct speculative Cyan flare under the left-aligned hero typography */}
      <motion.div
        animate={{
          x: [0, 30, -30, 0],
          y: [0, 20, -20, 0],
          opacity: [0.15, 0.22, 0.15, 0.15],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform' }}
        className="absolute top-[15%] left-[5%] w-[55vw] h-[55vw] bg-[radial-gradient(circle,rgba(6,182,212,0.05)_0%,transparent_70%)]"
      />

      {/* Cinematic Viewport Vignette */}
      <div className="cinematic-vignette" />
    </div>
  );
}
