'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { sectionReveal } from '../lib/motion';
import { Award, Heart, Sparkles, Milestone } from 'lucide-react';

interface Metric {
  value: string;
  label: string;
  icon: React.ComponentType<any>;
}

const METRICS_DATA: Metric[] = [
  { value: '03+', label: 'Creative Design Mentions', icon: Award },
  { value: '45M+', label: 'User Code Interactions', icon: Heart },
  { value: '99%', label: 'Lighthouse PageSpeed Targets', icon: Sparkles },
  { value: '06+', label: 'Years Engineering Software', icon: Milestone },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 px-4 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Biography Column */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            variants={sectionReveal}
            className="lg:col-span-7 relative z-20"
          >
            <div className="text-xs uppercase tracking-widest text-cyan-400 font-bold font-space mb-3">
              Who is Yatharth?
            </div>
            <h2 className="font-space font-extrabold text-4xl md:text-6xl text-slate-100 tracking-tight mb-8">
              THE HUMAN ELEMENT
            </h2>
            <div className="w-[120px] h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500 mb-8" />
            
            <p className="text-slate-300 font-sans text-base md:text-lg leading-relaxed font-light mb-6">
              I am a performance-focused creative technologist bridging the boundary between digital art and sophisticated software engineering. Instead of treating websites as static brochures, I build them as dynamic, living systems.
            </p>
            
            <p className="text-slate-400 font-sans text-sm md:text-base leading-relaxed font-light mb-8">
              My philosophy relies on absolute visual composition, fluid interaction paths, and robust software engineering. Whether optimizing complex 3D meshes for mobile Safari, detailing double-border specular glass cards, or compiling efficient animation pipelines, I ensure every single pixel is calculated with intention.
            </p>

            <blockquote className="border-l-2 border-cyan-500 pl-4 py-1.5 italic text-slate-300 font-sans font-light">
              "Great interfaces are built at the intersection of aesthetic courage and deep engineering respect."
            </blockquote>
          </motion.div>

          {/* Builder Metrics Column */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            variants={sectionReveal}
            className="lg:col-span-5 relative z-10 w-full"
          >
            <div className="grid grid-cols-2 gap-4">
              {METRICS_DATA.map((metric, idx) => {
                const Icon = metric.icon;
                return (
                  <div
                    key={idx}
                    className="glass-panel rounded-2xl p-6 flex flex-col justify-between border-white/05 hover:border-white/10 hover:scale-102 hover:shadow-[0_8px_32px_rgba(6,182,212,0.05)] transition-all duration-300 group select-none"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <Icon className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    <div>
                      <div className="font-space font-extrabold text-3xl md:text-4xl text-slate-100 tracking-tight mb-1 group-hover:text-cyan-200 transition-colors">
                        {metric.value}
                      </div>
                      <div className="text-[10px] md:text-xs font-semibold tracking-wider text-slate-500 uppercase">
                        {metric.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
