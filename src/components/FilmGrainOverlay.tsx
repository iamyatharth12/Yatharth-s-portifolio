'use client';

import React from 'react';
import { usePerformanceTier } from '../hooks/usePerformanceTier';

export default function FilmGrainOverlay() {
  const tier = usePerformanceTier();

  // Disable dynamic grain on LOW performance tiers to preserve CPU cycles
  if (tier === 'LOW') return null;

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-40 select-none overflow-hidden"
      style={{ opacity: tier === 'HIGH' ? 0.04 : 0.02 }}
    >
      <div 
        className="absolute inset-[-200%] bg-repeat animate-grain"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
