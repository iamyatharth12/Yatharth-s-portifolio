'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { sectionReveal, staggerContainer } from '../lib/motion';
import { Layout, Palette, Server } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // Percentage (e.g. 95)
}

interface SkillGroup {
  title: string;
  icon: React.ComponentType<any>;
  description: string;
  skills: Skill[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'FRONTEND ENGINEERING',
    icon: Layout,
    description: 'Developing hyper-fast interactive applications with robust architecture and responsive fluid structures.',
    skills: [
      { name: 'React / Next.js (App Router)', level: 98 },
      { name: 'TypeScript & OOP Architectures', level: 94 },
      { name: 'Framer Motion & Momentum Scroll', level: 96 },
      { name: 'Canvas2D / WebGL Repulsions', level: 90 },
      { name: 'Performance Tier Sampling', level: 92 },
    ],
  },
  {
    title: 'INTERACTION & UI DESIGN',
    icon: Palette,
    description: 'Crafting luxury visual languages, immersive glass-morphic patterns, and motion-driven layout systems.',
    skills: [
      { name: 'Apple Vision Pro Material Design', level: 95 },
      { name: 'Advanced Cinematic Typography', level: 92 },
      { name: 'Figma Prototyping & Layouts', level: 88 },
      { name: 'Spatial Depth & Parallax Art', level: 90 },
      { name: 'Lighting Shaders & Reflections', level: 85 },
    ],
  },
  {
    title: 'SYSTEM ARCHITECTURE',
    icon: Server,
    description: 'Engineering optimized headless endpoints, caching middlewares, and bulletproof deployment pipelines.',
    skills: [
      { name: 'Node.js & Backend Runtimes', level: 86 },
      { name: 'Edge Handlers & Serverless Middleware', level: 88 },
      { name: 'RESTful / GraphQL API Scalability', level: 90 },
      { name: 'Vercel / Cloudflare Infrastructure', level: 94 },
      { name: 'Core Web Vitals Optimizations', level: 98 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionReveal}
          className="mb-20 text-center lg:text-left relative z-20"
        >
          <div className="text-xs uppercase tracking-widest text-cyan-400 font-bold font-space mb-3">
            Competency Dashboard
          </div>
          <h2 className="font-space font-extrabold text-4xl md:text-6xl text-slate-100 tracking-tight">
            ENGINEERED SPECIALTIES
          </h2>
          <div className="w-[120px] h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500 mt-6 mx-auto lg:mx-0" />
        </motion.div>

        {/* Dashboard Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer(0.15)}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10"
        >
          {SKILL_GROUPS.map((group, gIdx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={gIdx}
                variants={sectionReveal}
                className="glass-panel rounded-3xl p-6 md:p-8 border-white/05 hover:border-white/10 hover:shadow-[0_12px_40px_rgba(6,182,212,0.06)] transition-all duration-500 select-none group"
              >
                {/* Title & Icon Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-3 rounded-2xl glass-panel border-white/10 text-cyan-400 group-hover:scale-110 transition-transform duration-300">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-space font-extrabold text-lg text-slate-100 tracking-tight">
                      {group.title}
                    </h3>
                    <div className="w-[40px] h-[1px] bg-cyan-500/50 mt-1" />
                  </div>
                </div>

                <p className="text-slate-400 text-xs md:text-sm font-sans font-light leading-relaxed mb-8 h-[60px] overflow-hidden">
                  {group.description}
                </p>

                {/* Progress bars list */}
                <div className="space-y-6">
                  {group.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-2">
                      <div className="flex justify-between text-xs font-sans tracking-wide">
                        <span className="text-slate-300 font-light">{skill.name}</span>
                        <span className="text-cyan-400 font-semibold">{skill.level}%</span>
                      </div>
                      
                      {/* Premium Bar Backtrack */}
                      <div className="w-full h-1.5 rounded-full bg-white/05 overflow-hidden border border-white/05 relative">
                        {/* Glow sweep overlay */}
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
                          className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 relative"
                        >
                          <div className="absolute right-0 top-0 bottom-0 w-4 bg-white/40 blur-xs animate-pulse" />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </motion.div>
        
      </div>
    </section>
  );
}
