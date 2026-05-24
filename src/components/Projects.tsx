'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useSpring, useMotionTemplate, AnimatePresence, Variants } from 'framer-motion';
import { sectionReveal, staggerContainer } from '../lib/motion';
import { usePerformanceTier } from '../hooks/usePerformanceTier';
import { Terminal, Shield, Briefcase, ExternalLink, Cpu, Target, Database, ChevronDown } from 'lucide-react';

// STORY ANIMATION CONFIGURATIONS
const storyVariants: Variants = {
  collapsed: { 
    height: 0, 
    opacity: 0,
    marginTop: 0,
    transition: {
      height: { duration: 0.3, ease: [0.16, 1, 0.3, 1] as const },
      opacity: { duration: 0.2 }
    }
  },
  expanded: { 
    height: 'auto', 
    opacity: 1, 
    marginTop: 24,
    transition: { 
      height: { type: 'spring', stiffness: 120, damping: 22 },
      opacity: { duration: 0.4 },
      staggerChildren: 0.08,
      delayChildren: 0.05
    } 
  }
};

const childVariants: Variants = {
  collapsed: { y: 12, opacity: 0 },
  expanded: { 
    y: 0, 
    opacity: 1, 
    transition: { type: 'spring', stiffness: 130, damping: 18 } 
  }
};

// 1. SCHOLR CARD - Startup & Product-led Growth (PLG) Aesthetic
function ScholrCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const tier = usePerformanceTier();
  const [isHovered, setIsHovered] = useState(false);

  // Smooth springs for Apple Vision Pro 3D tilt
  const rotateX = useSpring(0, { stiffness: 120, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 22 });
  const mouseX = useSpring(0, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || tier === 'LOW') return;
    const rect = cardRef.current.getBoundingClientRect();
    rotateX.set(((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -3.5);
    rotateY.set(((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 3.5);
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setIsHovered(false);
  };

  const tiltStyle = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const glowStyle = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.07), transparent 80%)`;

  return (
    <Link href="/projects/scholr" className="block no-underline">
      <motion.div
        variants={sectionReveal}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ transform: tier !== 'LOW' ? tiltStyle : undefined, transformStyle: 'preserve-3d' }}
        className="glass-panel rounded-3xl p-6 md:p-10 mb-12 cursor-pointer relative z-10 border-white/05 overflow-hidden group select-none transition-all duration-300"
      >
        {/* Proximity spotlight glow */}
        {tier !== 'LOW' && (
          <motion.div 
            style={{ background: glowStyle }} 
            className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" 
          />
        )}
        <div className="absolute top-0 right-0 w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.05)_0%,transparent_70%)] pointer-events-none z-0" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" style={{ transform: tier !== 'LOW' ? 'translateZ(30px)' : undefined }}>
          {/* Story Narrative & Metadata */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-bold font-space px-3 py-1 rounded-full bg-emerald-950/20 border border-emerald-500/10">
                  STARTUP / EDTECH PLATFORM
                </span>
                <span className="text-[10px] font-mono text-slate-500">// 12K MAU // GUWAHATI DATA</span>
              </div>

              <h3 className="font-space font-extrabold text-2xl md:text-4xl text-slate-100 tracking-tight mb-4 group-hover:text-emerald-300 transition-colors duration-300 flex items-center gap-3">
                SCHOLR DISCOVERY ENGINE
                <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${isHovered ? 'rotate-180 text-emerald-400' : ''}`} />
              </h3>

              {/* Tagline / Teaser */}
              <p className="text-slate-300 text-xs md:text-sm font-sans font-light leading-relaxed mb-4">
                A centralized, highly searchable discovery and comparison platform engineered to resolve Guwahati's highly fragmented K-12 school evaluation workflow.
              </p>

              {/* Progressive Story Expansion */}
              <motion.div
                variants={storyVariants}
                initial="collapsed"
                animate={isHovered ? "expanded" : "collapsed"}
                className="overflow-hidden space-y-4 border-t border-white/05 pt-4"
              >
                <motion.div variants={childVariants} className="flex flex-col gap-1 text-left">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-emerald-400 font-bold flex items-center gap-1.5">
                    <Target className="w-3 h-3" /> THE CHALLENGE
                  </span>
                  <p className="text-slate-300 text-xs font-light leading-relaxed">
                    Guwahati parents were overwhelmed by fragmented school information, making school comparisons exhausting, opaque, and highly manual.
                  </p>
                </motion.div>

                <motion.div variants={childVariants} className="flex flex-col gap-1 text-left">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-emerald-400 font-bold flex items-center gap-1.5">
                    <Briefcase className="w-3 h-3" /> MY ROLE
                  </span>
                  <p className="text-slate-300 text-xs font-light leading-relaxed">
                    Lead Product Developer — Architected the compare matrices, designed relational schemas, and engineered Supabase real-time search triggers.
                  </p>
                </motion.div>

                <motion.div variants={childVariants} className="flex flex-col gap-1 text-left">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-emerald-400 font-bold flex items-center gap-1.5">
                    <Shield className="w-3 h-3" /> THE OUTCOME & IMPACT
                  </span>
                  <p className="text-slate-300 text-xs font-light leading-relaxed">
                    Successfully captured over 12K Monthly Active Users (MAU) during local validation, establishing a validated market MVP ready for regional scale.
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 pt-5 mt-4 border-t border-white/05">
              {['Next.js', 'Supabase Realtime', 'Vercel Edge', 'Compare Pipelines', 'Trust Freshness'].map((tech) => (
                <span key={tech} className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase bg-white/[0.02] border border-white/05 px-3 py-1 rounded-md">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Startup Dash Preview */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[340px] aspect-[4/3] rounded-2xl glass-panel-dark border-white/05 p-6 flex flex-col justify-between relative overflow-hidden group/preview">
              <div className="flex justify-between items-center pb-3 border-b border-white/05">
                <span className="text-[9px] font-mono tracking-widest text-slate-500">// USER RETENTION MATRIX</span>
                <Database className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
              </div>

              {/* Growth Columns */}
              <div className="flex items-end gap-3.5 h-24 pt-4 px-2">
                {[25, 45, 35, 60, 85, 70, 95].map((val, idx) => (
                  <div key={idx} className="flex-1 bg-slate-800/40 rounded-t-md h-full relative overflow-hidden">
                    <motion.div
                      initial={{ height: 0 }}
                      whileInView={{ height: `${val}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: 'easeOut', delay: idx * 0.06 }}
                      className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-emerald-500/10 to-emerald-400/25 rounded-t-md" 
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-white/05">
                <div>
                  <div className="text-[9px] font-mono text-slate-500 uppercase">growth score</div>
                  <div className="font-space font-bold text-xs text-emerald-300">+24.5% MAU</div>
                </div>
                <span className="p-2 rounded-full glass-panel border-white/10 group-hover/preview:bg-emerald-500 group-hover/preview:text-black transition-colors duration-300">
                  <ExternalLink className="w-3.5 h-3.5 text-slate-200 group-hover/preview:text-black" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

// 2. EXPLAINX COMPILER CARD - Monospace Developer Tool Aesthetic
function ExplainXCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const tier = usePerformanceTier();
  const [isHovered, setIsHovered] = useState(false);

  // Smooth springs for Apple Vision Pro 3D tilt
  const rotateX = useSpring(0, { stiffness: 120, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 22 });
  const mouseX = useSpring(0, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || tier === 'LOW') return;
    const rect = cardRef.current.getBoundingClientRect();
    rotateX.set(((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -3.5);
    rotateY.set(((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 3.5);
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setIsHovered(false);
  };

  const tiltStyle = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const glowStyle = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(168, 85, 246, 0.06), transparent 80%)`;

  return (
    <Link href="/projects/explainx-pro" className="block no-underline">
      <motion.div
        variants={sectionReveal}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ transform: tier !== 'LOW' ? tiltStyle : undefined, transformStyle: 'preserve-3d' }}
        className="glass-panel rounded-3xl p-6 md:p-10 mb-12 cursor-pointer relative z-10 border-white/05 overflow-hidden group select-none transition-all duration-300"
      >
        {/* Proximity spotlight glow */}
        {tier !== 'LOW' && (
          <motion.div 
            style={{ background: glowStyle }} 
            className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" 
          />
        )}
        <div className="absolute top-0 right-0 w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.05)_0%,transparent_70%)] pointer-events-none z-0" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" style={{ transform: tier !== 'LOW' ? 'translateZ(30px)' : undefined }}>
          {/* Story Narrative & Metadata */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-[9px] uppercase tracking-widest text-purple-300 font-bold font-space px-3 py-1 rounded-full bg-purple-950/20 border border-purple-500/10">
                  AI DEBUGGER / DEVTOOL
                </span>
                <span className="text-[10px] font-mono text-slate-500">// VS CODE EXTENSION MVP // CONTEXT CORE</span>
              </div>

              <h3 className="font-space font-extrabold text-2xl md:text-4xl text-slate-100 tracking-tight mb-4 group-hover:text-purple-300 transition-colors duration-300 flex items-center gap-3">
                EXPLAINX COMPILER PRO
                <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${isHovered ? 'rotate-180 text-purple-400' : ''}`} />
              </h3>

              {/* Tagline / Teaser */}
              <p className="text-slate-300 text-xs md:text-sm font-sans font-light leading-relaxed mb-4">
                An advanced, context-aware AI compilation parsing pipeline designed to intercept cryptic terminal warnings and render immediate, codebase-focused solutions.
              </p>

              {/* Progressive Story Expansion */}
              <motion.div
                variants={storyVariants}
                initial="collapsed"
                animate={isHovered ? "expanded" : "collapsed"}
                className="overflow-hidden space-y-4 border-t border-white/05 pt-4"
              >
                <motion.div variants={childVariants} className="flex flex-col gap-1 text-left">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-purple-300 font-bold flex items-center gap-1.5">
                    <Target className="w-3 h-3" /> THE CHALLENGE
                  </span>
                  <p className="text-slate-300 text-xs font-light leading-relaxed">
                    Developers waste immense time copying/pasting complex stack traces into web browsers, lacking access to local codebase context.
                  </p>
                </motion.div>

                <motion.div variants={childVariants} className="flex flex-col gap-1 text-left">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-purple-300 font-bold flex items-center gap-1.5">
                    <Briefcase className="w-3 h-3" /> MY ROLE
                  </span>
                  <p className="text-slate-300 text-xs font-light leading-relaxed">
                    Frontend & AI Systems Architect — Engineered the Monaco editor AST tokenizer integrations, local retrieval pipelines, and error parser layers.
                  </p>
                </motion.div>

                <motion.div variants={childVariants} className="flex flex-col gap-1 text-left">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-purple-300 font-bold flex items-center gap-1.5">
                    <Shield className="w-3 h-3" /> THE OUTCOME & IMPACT
                  </span>
                  <p className="text-slate-300 text-xs font-light leading-relaxed">
                    Successfully cut median error resolution cycles by 64% in developer trial groups, laying the architecture for VS Code integrations.
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 pt-5 mt-4 border-t border-white/05 font-mono">
              {['AI Pipelines', 'OCR Terminal', 'AST Tokenizers', 'Monaco Core', 'Worker Threads'].map((tech) => (
                <span key={tech} className="text-[9px] tracking-wider text-slate-400 uppercase bg-white/[0.02] border border-white/05 px-3 py-1 rounded-md">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Monospace Code Editor preview */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[340px] aspect-[4/3] rounded-2xl glass-panel-dark border-white/05 p-5 flex flex-col justify-between relative overflow-hidden group/preview font-mono text-[8px]">
              <div className="flex justify-between items-center pb-3 border-b border-white/05 text-slate-500">
                <span>// SOURCE AI DEBUG DECK</span>
                <Terminal className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
              </div>

              {/* Structured debugging mockup */}
              <div className="flex-1 py-3 space-y-1.5 select-none font-medium text-slate-400">
                <div><span className="text-purple-400"># PROBLEM:</span> <span className="text-red-400">Cryptic Stack Trace</span></div>
                <div><span className="text-purple-400"># CAUSE:</span> <span className="text-amber-400">Monaco Token Thread Lock</span></div>
                <div><span className="text-purple-400"># RESOLUTION:</span> <span className="text-emerald-400">Defer background worker compile</span></div>
                <div className="pl-3 font-semibold text-slate-500">// Recommended Fix:</div>
                <div className="pl-3 text-cyan-300">spawnWorkerProcess(tokenStream);</div>
              </div>

              <div className="flex justify-between items-center pt-3 border-t border-white/05">
                <div>
                  <div className="text-[8px] text-slate-500 uppercase">runtime analysis</div>
                  <div className="font-bold text-xs text-purple-300">0.2ms DEPLOYED</div>
                </div>
                <span className="p-2 rounded-full glass-panel border-white/10 group-hover/preview:bg-purple-500 group-hover/preview:text-black transition-colors duration-300">
                  <ExternalLink className="w-3.5 h-3.5 text-slate-200 group-hover/preview:text-black" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

// 3. ARIA / NOVA CARD - Local AI Assistant (PyQt6) Concentric Orbits Aesthetic
function AriaCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const tier = usePerformanceTier();
  const [isHovered, setIsHovered] = useState(false);

  // Smooth springs for Apple Vision Pro 3D tilt
  const rotateX = useSpring(0, { stiffness: 120, damping: 22 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 22 });
  const mouseX = useSpring(0, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || tier === 'LOW') return;
    const rect = cardRef.current.getBoundingClientRect();
    rotateX.set(((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -3.5);
    rotateY.set(((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 3.5);
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setIsHovered(false);
  };

  const tiltStyle = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const glowStyle = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(99, 102, 241, 0.06), transparent 80%)`;

  return (
    <Link href="/projects/aria" className="block no-underline">
      <motion.div
        variants={sectionReveal}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{ transform: tier !== 'LOW' ? tiltStyle : undefined, transformStyle: 'preserve-3d' }}
        className="glass-panel rounded-3xl p-6 md:p-10 mb-12 cursor-pointer relative z-10 border-white/05 overflow-hidden group select-none transition-all duration-300"
      >
        {/* Proximity spotlight glow */}
        {tier !== 'LOW' && (
          <motion.div 
            style={{ background: glowStyle }} 
            className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" 
          />
        )}
        <div className="absolute top-0 right-0 w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.05)_0%,transparent_70%)] pointer-events-none z-0" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" style={{ transform: tier !== 'LOW' ? 'translateZ(30px)' : undefined }}>
          {/* Story Narrative & Metadata */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-[9px] uppercase tracking-widest text-indigo-400 font-bold font-space px-3 py-1 rounded-full bg-indigo-950/20 border border-indigo-500/10">
                  LOCAL-FIRST AI ASSISTANT
                </span>
                <span className="text-[10px] font-mono text-slate-500">// OFFLINE OLLAMA CORE // VOICE MODULE</span>
              </div>

              <h3 className="font-space font-extrabold text-2xl md:text-4xl text-slate-100 tracking-tight mb-4 group-hover:text-indigo-300 transition-colors duration-300 flex items-center gap-3">
                ARIA LOCAL DESKTOP SYSTEM
                <ChevronDown className={`w-5 h-5 text-slate-500 transition-transform duration-300 ${isHovered ? 'rotate-180 text-indigo-400' : ''}`} />
              </h3>

              {/* Tagline / Teaser */}
              <p className="text-slate-300 text-xs md:text-sm font-sans font-light leading-relaxed mb-4">
                A localized, privacy-first PyQt6 desktop system companion utilizing speech recognition modules and deep OS automation scripting hooks.
              </p>

              {/* Progressive Story Expansion */}
              <motion.div
                variants={storyVariants}
                initial="collapsed"
                animate={isHovered ? "expanded" : "collapsed"}
                className="overflow-hidden space-y-4 border-t border-white/05 pt-4"
              >
                <motion.div variants={childVariants} className="flex flex-col gap-1 text-left">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-indigo-400 font-bold flex items-center gap-1.5">
                    <Target className="w-3 h-3" /> THE CHALLENGE
                  </span>
                  <p className="text-slate-300 text-xs font-light leading-relaxed">
                    Cloud assistants suffer from high internet dependency latencies, compromise privacy, and lack low-level OS automation access.
                  </p>
                </motion.div>

                <motion.div variants={childVariants} className="flex flex-col gap-1 text-left">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-indigo-400 font-bold flex items-center gap-1.5">
                    <Briefcase className="w-3 h-3" /> MY ROLE
                  </span>
                  <p className="text-slate-300 text-xs font-light leading-relaxed">
                    Systems Engineer — Designed the PyQt6 background thread manager, localized speech parsing UI, and crafted custom Python OS shell hooks.
                  </p>
                </motion.div>

                <motion.div variants={childVariants} className="flex flex-col gap-1 text-left">
                  <span className="text-[9px] font-mono uppercase tracking-[0.2em] text-indigo-400 font-bold flex items-center gap-1.5">
                    <Shield className="w-3 h-3" /> THE OUTCOME & IMPACT
                  </span>
                  <p className="text-slate-300 text-xs font-light leading-relaxed">
                    Achieved responsive sub-100ms offline response profiles entirely locally by running optimized quantized models on the edge.
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 pt-5 mt-4 border-t border-white/05">
              {['Python', 'PyQt6 Desktop', 'Ollama Offline', 'Speech Recognition', 'OS Shell Hooks'].map((tech) => (
                <span key={tech} className="text-[9px] font-semibold tracking-wider text-slate-400 uppercase bg-white/[0.02] border border-white/05 px-3 py-1 rounded-md">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Spatial Neural Orbit Preview */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[340px] aspect-[4/3] rounded-2xl glass-panel-dark border-white/05 flex flex-col justify-center items-center relative overflow-hidden group/preview select-none">
              {/* Visual concentric spatial circles (disabled rotate animation on LOW tier) */}
              <motion.div
                animate={tier !== 'LOW' ? { rotate: 360 } : undefined}
                transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                className="absolute w-[180px] h-[180px] rounded-full border border-dashed border-indigo-500/10 flex items-center justify-center"
              >
                <div className="w-4 h-4 rounded-full bg-indigo-500/20 absolute top-4 left-4" />
              </motion.div>
              
              <motion.div
                animate={tier !== 'LOW' ? { rotate: -360 } : undefined}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
                className="absolute w-[110px] h-[110px] rounded-full border border-indigo-500/20 flex items-center justify-center"
              >
                <div className="w-3 h-3 rounded-full bg-purple-500/30 absolute bottom-2 right-2" />
              </motion.div>

              <Cpu className="w-10 h-10 text-indigo-400/60 group-hover/preview:text-indigo-400 group-hover/preview:scale-110 transition-all duration-500 relative z-10" />

              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-20">
                <span className="text-[9px] font-mono tracking-widest text-slate-500">LOCAL MODEL ACTIVE</span>
                <span className="p-2 rounded-full glass-panel border-white/10 group-hover/preview:bg-indigo-500 group-hover/preview:text-black transition-colors duration-300">
                  <ExternalLink className="w-3.5 h-3.5 text-slate-200 group-hover/preview:text-black" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionReveal}
          className="mb-20 text-center lg:text-left relative z-20"
        >
          <div className="text-xs uppercase tracking-widest text-purple-400 font-bold font-space mb-3">
            Selected Works
          </div>
          <h2 className="font-space font-extrabold text-4xl md:text-6xl text-slate-100 tracking-tight">
            CRAFTED DEPLOYMENTS
          </h2>
          <div className="w-[120px] h-[2px] bg-gradient-to-r from-purple-500 to-indigo-500 mt-6 mx-auto lg:mx-0" />
        </motion.div>

        {/* Multi-Dimensional Showcases */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer(0.2)}
          className="relative z-10 space-y-8"
        >
          <ScholrCard />
          <ExplainXCard />
          <AriaCard />
        </motion.div>
      </div>
    </section>
  );
}
