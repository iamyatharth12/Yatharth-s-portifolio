'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { usePerformanceTier } from '../hooks/usePerformanceTier';

export default function AmbientLighting() {
  const tier = usePerformanceTier();

  if (tier === 'LOW') {
    // Low performance fallback: Static subtle gradient backdrop
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-900/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-purple-900/10 blur-[120px]" />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-black select-none">
      {/* Deep Space Indigo Ambient Glow */}
      <motion.div
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -80, 50, 0],
          scale: [1, 1.15, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform' }}
        className="absolute top-[-20%] left-[-15%] w-[80vw] h-[80vw] rounded-full bg-gradient-to-tr from-indigo-950/15 to-indigo-900/20 blur-[150px] md:blur-[220px]"
      />

      {/* Twilight Violet Core Glow */}
      <motion.div
        animate={{
          x: [0, -70, 50, 0],
          y: [0, 80, -60, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ willChange: 'transform' }}
        className="absolute bottom-[-20%] right-[-10%] w-[75vw] h-[75vw] rounded-full bg-gradient-to-bl from-purple-950/15 to-violet-900/20 blur-[150px] md:blur-[220px]"
      />

      {/* Premium Luxury Blue Flare */}
      {tier === 'HIGH' && (
        <motion.div
          animate={{
            x: [0, 100, -80, 0],
            y: [0, 50, -50, 0],
            opacity: [0.3, 0.5, 0.3, 0.3],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{ willChange: 'transform' }}
          className="absolute top-[25%] left-[30%] w-[50vw] h-[50vw] rounded-full bg-blue-950/10 blur-[180px]"
        />
      )}
    </div>
  );
}
