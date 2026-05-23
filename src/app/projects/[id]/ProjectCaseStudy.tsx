'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CaseStudyData } from '../../../data/caseStudies';
import { 
  ArrowLeft, 
  Calendar, 
  User, 
  Cpu, 
  Layers, 
  Settings, 
  Database, 
  Sparkles, 
  Terminal, 
  ExternalLink, 
  Shield, 
  Target, 
  Briefcase, 
  Play, 
  Check, 
  Copy, 
  CheckCircle2, 
  ArrowRight,
  TrendingUp,
  Brain,
  Code2
} from 'lucide-react';
import Magnetic from '../../../components/Magnetic';

interface ProjectCaseStudyProps {
  project: CaseStudyData;
}

export default function ProjectCaseStudy({ project }: ProjectCaseStudyProps) {
  // Animating triggers
  const containerReveal = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.2,
      }
    }
  };

  const itemReveal = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const } }
  };

  return (
    <div className="min-h-screen bg-[#020204] text-slate-100 font-sans selection:bg-purple-500/30 selection:text-purple-200 overflow-x-hidden relative">
      
      {/* Cinematic Vignettes and Spotlights (Gradients replace CPU-heavy blur filters) */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.01),transparent_60%)] pointer-events-none" />
        <div 
          style={{ 
            background: `radial-gradient(circle at top right, ${
              project.id === 'scholr' ? 'rgba(16, 185, 129, 0.05)' :
              project.id === 'explainx-pro' ? 'rgba(168, 85, 247, 0.05)' :
              project.id === 'aria' ? 'rgba(99, 102, 241, 0.05)' : 'rgba(148, 163, 184, 0.05)'
            } 0%, transparent 70%)` 
          }}
          className="absolute top-0 right-0 w-[450px] h-[450px] rounded-full" 
        />
        <div className="absolute bottom-0 left-0 w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle_at_bottom_left,rgba(99,102,241,0.02),transparent_70%)]" />
        <div className="absolute inset-0 bg-[#020204]/05 mix-blend-overlay" />
      </div>

      <div className="max-w-6xl mx-auto px-4 md:px-8 py-16 relative z-10">
        
        {/* Navigation Head */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="mb-12 flex justify-between items-center"
        >
          <Magnetic range={40}>
            <Link 
              href="/#projects" 
              className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition-colors py-2 px-4 glass-panel rounded-full border-white/05"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Works</span>
            </Link>
          </Magnetic>

          <span className="text-[10px] font-mono text-slate-500 tracking-widest uppercase">
            // CASE STUDY SECURE NODE: {project.id}
          </span>
        </motion.div>

        {/* Dynamic Context Header */}
        <motion.div
          variants={containerReveal}
          initial="hidden"
          animate="show"
          className="mb-20"
        >
          {/* Category Tag */}
          <motion.div variants={itemReveal} className="flex items-center gap-3 mb-4">
            <span className="text-[10px] uppercase tracking-widest text-slate-300 font-bold font-space px-3 py-1 rounded-full bg-white/05 border border-white/10">
              {project.category}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500/80 animate-ping" />
            <span className="text-[10px] font-mono text-slate-500 tracking-widest">// DEPLOYMENT STATUS: VALIDATED</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemReveal} 
            className="font-space font-extrabold text-4xl md:text-7xl text-slate-100 tracking-tighter mb-8 uppercase leading-none"
          >
            {project.title}
          </motion.h1>

          <motion.p 
            variants={itemReveal} 
            className="text-lg md:text-xl font-sans font-light text-slate-400 leading-relaxed max-w-3xl mb-12"
          >
            {project.subtitle}
          </motion.p>

          {/* Metadata Bar */}
          <motion.div 
            variants={itemReveal}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 rounded-3xl glass-panel border-white/05 text-left"
          >
            <div>
              <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                <User className="w-3 h-3 text-purple-400" />
                Role
              </div>
              <div className="text-xs font-semibold text-slate-200">{project.role}</div>
            </div>
            <div>
              <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                <Calendar className="w-3 h-3 text-purple-400" />
                Timeline
              </div>
              <div className="text-xs font-semibold text-slate-200">{project.period}</div>
            </div>
            <div>
              <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                <Cpu className="w-3 h-3 text-purple-400" />
                System focus
              </div>
              <div className="text-xs font-semibold text-slate-200 uppercase">{project.id === 'scholr' ? 'Product SaaS' : project.id === 'explainx-pro' ? 'Devtool AST' : 'Local AI UI'}</div>
            </div>
            <div>
              <div className="text-[9px] font-mono text-slate-500 uppercase tracking-widest flex items-center gap-1.5 mb-2">
                <Layers className="w-3 h-3 text-purple-400" />
                Stack weight
              </div>
              <div className="text-xs font-semibold text-slate-200">Production Ready</div>
            </div>
          </motion.div>
        </motion.div>

        {/* Main Grid content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Left Column: Problem, Solution, Feature List */}
          <div className="lg:col-span-7 space-y-12">
            
            {/* Problem & Solution Panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Problem Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="glass-panel rounded-3xl p-6 border-white/05 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2.5 rounded-xl bg-red-500/10 text-red-400">
                    <Target className="w-4 h-4" />
                  </div>
                  <h3 className="font-space font-bold text-sm tracking-widest text-slate-200 uppercase">
                    The Problem
                  </h3>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                  {project.problem}
                </p>
              </motion.div>

              {/* Solution Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="glass-panel rounded-3xl p-6 border-white/05 hover:border-white/10 transition-colors"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400`}>
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <h3 className="font-space font-bold text-sm tracking-widest text-slate-200 uppercase">
                    The Solution
                  </h3>
                </div>
                <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                  {project.solution}
                </p>
              </motion.div>
            </div>

            {/* Feature Breakdown */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div>
                <h3 className="font-space font-extrabold text-xl md:text-2xl text-slate-200 tracking-tight uppercase">
                  Technical Feature Architecture
                </h3>
                <div className={`w-[80px] h-[1.5px] bg-${project.primaryColor} mt-2`} />
              </div>

              <div className="grid grid-cols-1 gap-4">
                {project.features.map((feature, idx) => (
                  <div 
                    key={idx} 
                    className="p-5 rounded-2xl glass-panel-dark border-white/05 hover:border-white/08 transition-all flex gap-4 items-start group"
                  >
                    <span className={`p-2 rounded-lg bg-white/03 border border-white/05 text-${project.primaryColor} group-hover:scale-105 transition-transform`}>
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <div>
                      <h4 className="font-space font-bold text-xs sm:text-sm text-slate-200 mb-1 uppercase tracking-wide">
                        {feature.title}
                      </h4>
                      <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Preview & Technical Specs */}
          <div className="lg:col-span-5 space-y-12">
            
            {/* Project Dynamic Visual Preview Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`glass-panel rounded-3xl p-6 border-white/05 relative overflow-hidden group/visual ${project.shadowGlow} transition-all duration-500`}
            >
              <div className="flex justify-between items-center pb-4 border-b border-white/05 mb-6">
                <span className="text-[9px] font-mono tracking-widest text-slate-500 uppercase">// SYSTEM TELEMETRY FRAME</span>
                <span className={`w-2 h-2 rounded-full bg-${project.primaryColor} animate-pulse`} />
              </div>

              {/* Dynamic visual generators based on type */}
              {project.visualType === 'metrics' && (
                <div className="space-y-6">
                  {/* Growth chart columns */}
                  <div className="flex items-end gap-3 h-32 pt-4 px-2">
                    {[20, 45, 30, 65, 80, 75, 95].map((val, idx) => (
                      <div key={idx} className="flex-1 bg-slate-900/40 rounded-t-md h-full relative overflow-hidden">
                        <motion.div
                          initial={{ height: 0 }}
                          whileInView={{ height: `${val}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.2, ease: 'easeOut', delay: idx * 0.08 }}
                          className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-${project.primaryColor}/10 to-${project.primaryColor}/30 rounded-t-md`}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-xl bg-white/02 border border-white/05">
                    <div>
                      <div className="text-[8px] font-mono text-slate-500 uppercase">Verification fresh score</div>
                      <div className={`font-space font-bold text-xs text-emerald-300`}>100% SECURED</div>
                    </div>
                    <TrendingUp className="w-5 h-5 text-emerald-400" />
                  </div>
                </div>
              )}

              {project.visualType === 'compiler' && (
                <div className="font-mono text-[10px] text-slate-400 space-y-3 bg-[#020204]/60 p-4 rounded-xl border border-white/05 select-none">
                  <div className="flex items-center gap-1.5 text-slate-500 pb-2 border-b border-white/05 mb-2">
                    <Terminal className="w-3.5 h-3.5 text-purple-400" />
                    <span>explainx_trace_engine.ts</span>
                  </div>
                  <div className="text-purple-400">&gt; npm run trace:analyze</div>
                  <div className="text-slate-500">[worker-1] Initializing AST log listeners...</div>
                  <div className="text-emerald-400">[worker-1] Core trace parsed successfully (0.2ms)</div>
                  <div className="text-slate-300">
                    <span className="text-purple-400">const</span> diagnostic = &#123;
                    <br />
                    &nbsp;&nbsp;origin: <span className="text-slate-300">"Async concurrency loop"</span>,
                    <br />
                    &nbsp;&nbsp;fixProposal: <span className="text-emerald-300">"Hoisted state listener wrapper"</span>,
                    <br />
                    &nbsp;&nbsp;diffScore: <span className="text-purple-300">0.96</span>
                    <br />
                    &#125;;
                  </div>
                  <div className="text-purple-400 animate-pulse">&gt; Ast compiler stable.</div>
                </div>
              )}

              {project.visualType === 'orbits' && (
                <div className="h-44 flex items-center justify-center relative select-none">
                  {/* Neural Concentric circles visual */}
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

                  <Brain className="w-12 h-12 text-indigo-400/60 animate-pulse relative z-10" />
                </div>
              )}

              {project.visualType === 'cinematic' && (
                <div className="w-full aspect-[16/9] rounded-xl glass-panel-dark border-white/05 flex flex-col justify-between relative overflow-hidden group/preview">
                  
                  {/* Letterbox wide overlays top and bottom */}
                  <div className="h-4 w-full bg-black/60 z-20 border-b border-white/05 flex justify-between px-3 items-center text-[7px] text-slate-500 font-mono">
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                      REC // ACTIVE
                    </span>
                    <span>ISO 800</span>
                  </div>
                  
                  <div className="flex-1 flex justify-center items-center z-10 bg-[#020204]/40 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-transparent via-[#020204]/20 to-transparent pointer-events-none" />
                    <Play className="w-7 h-7 text-slate-400 group-hover/preview:text-slate-100 group-hover/preview:scale-110 transition-all duration-300 relative z-20" />
                  </div>

                  <div className="h-4 w-full bg-black/60 z-20 border-t border-white/05 flex justify-between px-3 items-center text-[7px] text-slate-500 font-mono">
                    <span>00:14:24:08</span>
                    <span>TIMELINE OK</span>
                  </div>
                </div>
              )}

              {/* Tag Pill lists */}
              <div className="flex flex-wrap gap-2 pt-6 border-t border-white/05 mt-6">
                {project.tags.map((tag) => (
                  <span 
                    key={tag} 
                    className="text-[9px] font-mono tracking-wider text-slate-400 uppercase bg-white/[0.02] border border-white/05 px-2.5 py-1 rounded-md"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Technical Architecture */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-4"
            >
              <h3 className="font-space font-extrabold text-xl tracking-tight text-slate-200 uppercase">
                Systems Architecture
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                {project.architecture}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Narrative Build Journey */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 glass-panel rounded-3xl p-6 md:p-10 border-white/05 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle_at_top_right,rgba(168,85,247,0.03)_0%,transparent_70%)] pointer-events-none" />
          
          <div className="max-w-3xl space-y-6">
            <div>
              <span className="text-[10px] font-mono text-purple-400 tracking-widest uppercase">// THE ROAD TO PRODUCTION</span>
              <h2 className="font-space font-extrabold text-2xl md:text-4xl text-slate-100 tracking-tight uppercase">
                Chronological Build Journey
              </h2>
              <div className="w-[120px] h-[2px] bg-gradient-to-r from-purple-500 to-indigo-500 mt-4" />
            </div>

            <p className="text-slate-300 text-sm md:text-base font-sans font-light leading-relaxed">
              {project.journey}
            </p>
          </div>
        </motion.div>

        {/* Challenges & Key Decisions */}
        <div className="space-y-8 mb-20">
          <div>
            <h3 className="font-space font-extrabold text-2xl md:text-3xl text-slate-100 tracking-tight uppercase">
              Engineering Challenges & Friction Points
            </h3>
            <div className={`w-[100px] h-[2.5px] bg-${project.primaryColor} mt-3`} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {project.challenges.map((challenge, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="p-6 rounded-3xl glass-panel-dark border-white/05 flex flex-col justify-between h-full select-none"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4 font-mono text-[10px] text-slate-500">
                    <Settings className="w-3.5 h-3.5 text-purple-400" />
                    <span>CHALLENGE LOG #{idx + 1}</span>
                  </div>
                  <h4 className="font-space font-extrabold text-base text-slate-200 mb-3 uppercase tracking-tight">
                    {challenge.title}
                  </h4>
                  <p className="text-slate-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                    {challenge.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Future Direction / Roadmap */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-28 space-y-6"
        >
          <div>
            <h3 className="font-space font-extrabold text-2xl text-slate-100 uppercase tracking-tight">
              Future Direction & Roadmap
            </h3>
            <div className={`w-[60px] h-[1.5px] bg-${project.primaryColor} mt-2`} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.roadmap.map((step, idx) => (
              <div 
                key={idx} 
                className="p-6 rounded-2xl glass-panel border-white/05 flex gap-4 items-start"
              >
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 font-mono text-xs font-bold w-8 h-8 flex items-center justify-center">
                  0{idx + 1}
                </div>
                <div>
                  <h4 className="font-space font-bold text-xs sm:text-sm text-slate-200 mb-1 uppercase tracking-wide">
                    {step.title}
                  </h4>
                  <p className="text-slate-400 text-xs leading-relaxed font-sans font-light">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Massive call to action bottom */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center py-16 border-t border-white/05 relative overflow-hidden"
        >
          <span className="text-[10px] font-mono text-slate-500 tracking-widest uppercase mb-4 block">
            // COMPILER ROUTING SYSTEM TERMINATION
          </span>
          <h2 className="font-space font-extrabold text-3xl md:text-5xl text-slate-200 tracking-tight uppercase mb-8">
            Finished reading the narrative?
          </h2>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Magnetic range={50}>
              <Link 
                href="/#projects" 
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold font-space text-xs md:text-sm uppercase tracking-widest text-slate-900 bg-white hover:bg-slate-200 transition-colors inline-flex items-center justify-center gap-3 cursor-pointer"
              >
                <span>Browse Other Works</span>
                <ArrowRight className="w-4 h-4 text-slate-900" />
              </Link>
            </Magnetic>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
