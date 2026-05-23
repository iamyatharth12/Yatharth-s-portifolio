'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import { motion, useSpring, useMotionTemplate } from 'framer-motion';
import { sectionReveal, staggerContainer } from '../lib/motion';
import { Terminal, Shield, Briefcase, ExternalLink, Cpu, Target, Database } from 'lucide-react';

// 1. SCHOLR CARD - Startup & Product-led Growth (PLG) Aesthetic
function ScholrCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(0, { stiffness: 100, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 100, damping: 20 });
  const mouseX = useSpring(0, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    rotateX.set(((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -4);
    rotateY.set(((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 4);
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const tiltStyle = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const glowStyle = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(16, 185, 129, 0.06), transparent 80%)`;

  return (
    <Link href="/projects/scholr" className="block no-underline">
      <motion.div
        variants={sectionReveal}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform: tiltStyle, transformStyle: 'preserve-3d' }}
        className="glass-panel rounded-3xl p-6 md:p-10 mb-12 cursor-pointer relative z-10 border-white/05 overflow-hidden group select-none"
      >
      <motion.div style={{ background: glowStyle }} className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
      <div className="absolute top-0 right-0 w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.06)_0%,transparent_70%)] pointer-events-none z-0" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" style={{ transform: 'translateZ(30px)' }}>
        {/* Specs */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold font-space px-3 py-1 rounded-full bg-emerald-950/20 border border-emerald-500/10">
                STARTUP / EDTECH PLATFORM
              </span>
              <span className="text-[10px] font-mono text-slate-500">// 12K MAU // GUWAHATI DATA</span>
            </div>

            <h3 className="font-space font-extrabold text-2xl md:text-4xl text-slate-100 tracking-tight mb-6">
              SCHOLR DISCOVERY ENGINE
            </h3>

            <div className="space-y-4 mb-6 font-sans text-sm md:text-base leading-relaxed font-light">
              <div className="flex items-start gap-3">
                <Target className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300">
                  <strong className="text-slate-200 font-medium">Problem: </strong>
                  School evaluation is fragmented and poorly organized, making comparison highly exhausting for parents.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Briefcase className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300">
                  <strong className="text-slate-200 font-medium">My Solution: </strong>
                  A centralized, searchable discovery system featuring compare matrices, verified data signals, and Supabase retention tracking.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-4 h-4 text-emerald-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300">
                  <strong className="text-slate-200 font-medium">Startup Ambition: </strong>
                  Deployed locally to Guwahati schools as a validated market MVP, with pipeline setups to expand scale globally.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/05">
            {['Next.js', 'Supabase Realtime', 'Vercel Edge', 'Compare Pipelines', 'Trust freshness'].map((tech) => (
              <span key={tech} className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase bg-white/[0.02] border border-white/05 px-3 py-1 rounded-md">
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

            {/* Simulated Clean Dashboard Growth Columns */}
            <div className="flex items-end gap-3.5 h-24 pt-4 px-2">
              {[25, 45, 35, 60, 85, 70, 95].map((val, idx) => (
                <div key={idx} className="flex-1 bg-slate-800/40 rounded-t-md h-full relative overflow-hidden">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${val}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: 'easeOut', delay: idx * 0.08 }}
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
  const rotateX = useSpring(0, { stiffness: 100, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 100, damping: 20 });
  const mouseX = useSpring(0, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    rotateX.set(((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -4);
    rotateY.set(((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 4);
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const tiltStyle = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const glowStyle = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.05), transparent 80%)`;

  return (
    <Link href="/projects/explainx-pro" className="block no-underline">
      <motion.div
        variants={sectionReveal}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform: tiltStyle, transformStyle: 'preserve-3d' }}
        className="glass-panel rounded-3xl p-6 md:p-10 mb-12 cursor-pointer relative z-10 border-white/05 overflow-hidden group select-none"
      >
      <motion.div style={{ background: glowStyle }} className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
      <div className="absolute top-0 right-0 w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.06)_0%,transparent_70%)] pointer-events-none z-0" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" style={{ transform: 'translateZ(30px)' }}>
        {/* Specs */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] uppercase tracking-widest text-purple-300 font-bold font-space px-3 py-1 rounded-full bg-purple-950/20 border border-purple-500/10">
                AI DEBUGGER / DEVTOOL
              </span>
              <span className="text-[10px] font-mono text-slate-500">// VS CODE EXTENSION ROADMAP</span>
            </div>

            <h3 className="font-space font-extrabold text-2xl md:text-4xl text-slate-100 tracking-tight mb-6">
              EXPLAINX COMPILER PRO
            </h3>

            <div className="space-y-4 mb-6 font-sans text-sm md:text-base leading-relaxed font-light">
              <div className="flex items-start gap-3">
                <Target className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300">
                  <strong className="text-slate-200 font-medium">Problem: </strong>
                  Developers lose significant efficiency resolving cryptic error stack traces and terminal warnings.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Briefcase className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300">
                  <strong className="text-slate-200 font-medium">My Solution: </strong>
                  AI compilation pipeline isolating problems, identifying root causes, evaluating risks, and rendering recommended fixes.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-4 h-4 text-purple-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300">
                  <strong className="text-slate-200 font-medium">Workflow Integration: </strong>
                  Roadmapped for direct terminal integrations and VS Code extension releases to embed tools inside developers workflows.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/05 font-mono">
            {['AI Pipelines', 'OCR Terminal', 'AST Tokenizers', 'Monaco Core', 'Worker Threads'].map((tech) => (
              <span key={tech} className="text-[10px] tracking-wider text-slate-400 uppercase bg-white/[0.02] border border-white/05 px-3 py-1 rounded-md">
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
  const rotateX = useSpring(0, { stiffness: 100, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 100, damping: 20 });
  const mouseX = useSpring(0, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    rotateX.set(((e.clientY - rect.top - rect.height / 2) / (rect.height / 2)) * -4);
    rotateY.set(((e.clientX - rect.left - rect.width / 2) / (rect.width / 2)) * 4);
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const tiltStyle = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const glowStyle = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.05), transparent 80%)`;

  return (
    <Link href="/projects/aria" className="block no-underline">
      <motion.div
        variants={sectionReveal}
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transform: tiltStyle, transformStyle: 'preserve-3d' }}
        className="glass-panel rounded-3xl p-6 md:p-10 mb-12 cursor-pointer relative z-10 border-white/05 overflow-hidden group select-none"
      >
      <motion.div style={{ background: glowStyle }} className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
      <div className="absolute top-0 right-0 w-[260px] h-[260px] rounded-full bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.06)_0%,transparent_70%)] pointer-events-none z-0" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" style={{ transform: 'translateZ(30px)' }}>
        {/* Specs */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-[10px] uppercase tracking-widest text-indigo-400 font-bold font-space px-3 py-1 rounded-full bg-indigo-950/20 border border-indigo-500/10">
                LOCAL-FIRST AI ASSISTANT
              </span>
              <span className="text-[10px] font-mono text-slate-500">// VOICE MODULES // OFFLINE OLLAMA</span>
            </div>

            <h3 className="font-space font-extrabold text-2xl md:text-4xl text-slate-100 tracking-tight mb-6">
              ARIA LOCAL DESKTOP SYSTEM
            </h3>

            <div className="space-y-4 mb-6 font-sans text-sm md:text-base leading-relaxed font-light">
              <div className="flex items-start gap-3">
                <Target className="w-4 h-4 text-indigo-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300">
                  <strong className="text-slate-200 font-medium">Problem: </strong>
                  Modern AI assistants depend heavily on laggy, insecure cloud connections and lack system automation tooling.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Briefcase className="w-4 h-4 text-indigo-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300">
                  <strong className="text-slate-200 font-medium">My Solution: </strong>
                  A PyQt6 desktop companion supporting offline voice parsing, app launching, file integrations, and live web query scraping.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-4 h-4 text-indigo-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300">
                  <strong className="text-slate-200 font-medium">Core Architecture: </strong>
                  Offline local-first Ollama models mapped side-by-side with localized Python systems scripts.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-4 border-t border-white/05">
            {['Python', 'PyQt6 Desktop', 'Ollama offline', 'SpeechRecognition', 'OS System Hooks'].map((tech) => (
              <span key={tech} className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase bg-white/[0.02] border border-white/05 px-3 py-1 rounded-md">
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Spatial Neural Orbit Preview */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-[340px] aspect-[4/3] rounded-2xl glass-panel-dark border-white/05 flex flex-col justify-center items-center relative overflow-hidden group/preview select-none">
            {/* Visual concentric spatial circles */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              className="absolute w-[180px] h-[180px] rounded-full border border-dashed border-indigo-500/10 flex items-center justify-center"
            >
              <div className="w-4 h-4 rounded-full bg-indigo-500/20 absolute top-4 left-4" />
            </motion.div>
            
            <motion.div
              animate={{ rotate: -360 }}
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
          variants={staggerContainer(0.25)}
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
