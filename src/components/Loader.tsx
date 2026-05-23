'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Shield } from 'lucide-react';

interface LoaderProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  'ESTABLISHING ENCRYPTED SESSION',
  'SAMPLING CLIENT VIEWPORT BOUNDARIES',
  'DETECTING SYSTEM HARDWARE PERFORMANCE TIERS',
  'AUTHENTICATING USER COMPONENT: C0MRADE',
  'INITIALIZING PYQT6 CORE VOICE PIPELINES',
  'LOADING LOCAL OLLAMA OFFLINE MODELS',
  'ESTABLISHING DISCOVERY ENGINE CONNECTIONS',
  'SECURE CONNECTION ESTABLISHED',
];

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Prevent screen scroll while booting
    document.body.style.overflow = 'hidden';

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setIsDone(true);
            // Unlock scroll after complete wipe transitions (approx 1s)
            setTimeout(() => {
              document.body.style.overflow = 'unset';
              onComplete();
            }, 950);
          }, 400);
          return 100;
        }
        
        // Fast organic increments
        const increment = Math.floor(Math.random() * 8) + 4;
        const next = Math.min(100, prev + increment);
        
        // Stagger tech log display triggers
        const nextLogIndex = Math.floor((next / 100) * BOOT_LOGS.length);
        if (nextLogIndex < BOOT_LOGS.length) {
          setLogIndex(nextLogIndex);
        }
        
        return next;
      });
    }, 85);

    return () => {
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <div className="fixed inset-0 z-999 flex overflow-hidden pointer-events-auto select-none">
          
          {/* Left Glass Panel Half - Splits Symmetrically */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.9, ease: [0.85, 0, 0.15, 1] }}
            className="w-1/2 h-full bg-[#020205] border-r border-white/05 relative"
          >
            {/* Center Grid Alignment */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-[50%] z-50 flex flex-col items-center">
              <motion.div
                animate={{ scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-16 h-16 rounded-full glass-panel border-purple-500/30 flex items-center justify-center mb-4 backdrop-blur-3xl shadow-[0_0_50px_rgba(139,92,246,0.15)]"
              >
                <Shield className="w-6 h-6 text-purple-400" />
              </motion.div>
              <div className="font-space font-extrabold text-2xl tracking-[0.25em] text-white">C0MRADE</div>
              <div className="text-[10px] font-mono tracking-widest text-slate-500 uppercase mt-1">Core Portal</div>
            </div>
          </motion.div>

          {/* Right Glass Panel Half - Splits Symmetrically */}
          <motion.div
            initial={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.9, ease: [0.85, 0, 0.15, 1] }}
            className="w-1/2 h-full bg-[#020205] border-l border-white/05 relative flex flex-col justify-end p-8 md:p-12 items-end"
          >
            {/* Real-time Loading Metrics Tickers */}
            <div className="w-full max-w-sm text-right font-mono text-[10px] text-slate-500 space-y-2 select-none pr-0 md:pr-8 mb-16">
              <div className="flex justify-between items-center gap-4 text-slate-400">
                <span className="flex items-center gap-1.5 uppercase font-bold text-purple-400">
                  <Terminal className="w-3.5 h-3.5" />
                  c0mrade console
                </span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-1 bg-white/05 rounded-full overflow-hidden border border-white/05">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                  className="h-full bg-purple-500 shadow-[0_0_8px_rgba(139,92,246,0.6)]" 
                />
              </div>
              <div className="h-6 overflow-hidden relative">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={logIndex}
                    initial={{ y: 15, opacity: 0 }}
                    animate={{ y: 0, opacity: 0.8 }}
                    exit={{ y: -15, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-[9px] uppercase tracking-wider text-slate-400"
                  >
                    {BOOT_LOGS[logIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
}
