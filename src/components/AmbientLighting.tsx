'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { usePerformanceTier } from '../hooks/usePerformanceTier';

export default function AmbientLighting() {
  const tier = usePerformanceTier();

  // LOW TIER: 100% Static Backdrop Radial Gradients (Completely zero GPU repaint cycles)
  if (tier === 'LOW') {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none bg-[#020204]">
        {/* Static Specular Hardware-Accelerated Ambient Gradients */}
        <div className="absolute top-[-10%] left-[-10%] w-[80%] h-[80%] bg-[radial-gradient(circle,rgba(99,102,241,0.05)_0%,transparent_75%)]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[80%] h-[80%] bg-[radial-gradient(circle,rgba(139,92,246,0.035)_0%,transparent_75%)]" />
        {/* Vignette fallback */}
        <div className="cinematic-vignette" />
      </div>
    );
  }

  // MEDIUM TIER: Simplified 2-Layer Drift Animation (No scale transformations, extremely slow durations)
  if (tier === 'MEDIUM') {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020204] select-none">
        {/* Drifting Indigo Layer - Slow & Simple */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -50, 30, 0],
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ willChange: 'transform' }}
          className="absolute top-[-20%] left-[-15%] w-[85vw] h-[85vw] bg-[radial-gradient(circle,rgba(99,102,241,0.07)_0%,transparent_70%)]"
        />

        {/* Drifting Violet Layer - Slow & Simple */}
        <motion.div
          animate={{
            x: [0, -40, 30, 0],
            y: [0, 50, -30, 0],
          }}
          transition={{
            duration: 42,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ willChange: 'transform' }}
          className="absolute bottom-[-15%] right-[-10%] w-[80vw] h-[80vw] bg-[radial-gradient(circle,rgba(139,92,246,0.05)_0%,transparent_70%)]"
        />

        {/* Cinematic Viewport Vignette */}
        <div className="cinematic-vignette" />
      </div>
    );
  }

  // HIGH TIER: Elite 3-Layer Cinematic Atmosphere (Full scale, opacity breathing, rich multi-colored drifts)
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020204] select-none">
      {/* 1. Deep Indigo Core (Breathing and Drifting) */}
      <motion.div
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -75, 45, 0],
          scale: [1, 1.1, 0.95, 1],
          opacity: [0.8, 1, 0.85, 0.8],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform, opacity' }}
        className="absolute top-[-25%] left-[-20%] w-[95vw] h-[95vw] bg-[radial-gradient(circle,rgba(99,102,241,0.09)_0%,transparent_70%)]"
      />

      {/* 2. Twilight Violet Spark (Offset drift path) */}
      <motion.div
        animate={{
          x: [0, -65, 45, 0],
          y: [0, 65, -45, 0],
          scale: [1, 0.95, 1.08, 1],
          opacity: [0.7, 0.9, 0.7, 0.7],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform, opacity' }}
        className="absolute bottom-[-20%] right-[-15%] w-[90vw] h-[90vw] bg-[radial-gradient(circle,rgba(139,92,246,0.065)_0%,transparent_70%)]"
      />

      {/* 3. Specular Cyan / Metallic Silver-Blue Proximity Accents (Positioned below typography) */}
      <motion.div
        animate={{
          x: [0, 30, -35, 0],
          y: [0, 25, -20, 0],
          opacity: [0.12, 0.20, 0.12, 0.12],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform, opacity' }}
        className="absolute top-[18%] left-[5%] w-[60vw] h-[60vw] bg-[radial-gradient(circle,rgba(6,182,212,0.045)_0%,transparent_70%)]"
      />

      {/* Cinematic Viewport Vignette */}
      <div className="cinematic-vignette" />
    </div>
  );
}

