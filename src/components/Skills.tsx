'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { sectionReveal, staggerContainer } from '../lib/motion';
import { Cpu, Layout, Sparkles, Rocket } from 'lucide-react';

interface Skill {
  name: string;
  level: number; // Authentic Confidence/Depth level
}

interface SkillGroup {
  title: string;
  icon: React.ComponentType<any>;
  description: string;
  skills: Skill[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'PRODUCT ENGINEERING',
    icon: Cpu,
    description: 'Turning concepts into functional software. Focused on building lean MVPs, structural system design, and shipping fast iteration loops.',
    skills: [
      { name: 'Next.js Product Development', level: 90 },
      { name: 'System Design Thinking', level: 85 },
      { name: 'MVP Building & Iteration', level: 92 },
      { name: 'Scalable Frontend Architecture', level: 88 },
      { name: 'Deployment & Shipping Workflow', level: 86 },
    ],
  },
  {
    title: 'FRONTEND ENGINEERING',
    icon: Layout,
    description: 'Crafting modern, interactive user interfaces. Passionate about fluid layouts, responsive architectures, and motion-driven design.',
    skills: [
      { name: 'React / Next.js', level: 92 },
      { name: 'TypeScript Foundations', level: 90 },
      { name: 'Responsive UI Systems', level: 88 },
      { name: 'Motion Driven Interfaces', level: 86 },
      { name: 'Frontend Performance Awareness', level: 84 },
    ],
  },
  {
    title: 'AI & SYSTEMS DEV',
    icon: Sparkles,
    description: 'Experimenting with localized agent concepts, tooling integrations, Python helper scripts, and automated execution workflows.',
    skills: [
      { name: 'AI Assistant Systems', level: 88 },
      { name: 'Local / Cloud AI Integration', level: 86 },
      { name: 'Developer Tool Concepts', level: 84 },
      { name: 'Python Application Development', level: 82 },
      { name: 'Tool Execution & Automation', level: 85 },
    ],
  },
  {
    title: 'BUILDER & STARTUP',
    icon: Rocket,
    description: 'Solving real-world problems through rapid experimentation, clean UX intuition, and technical creativity.',
    skills: [
      { name: 'Problem Solving Through Products', level: 92 },
      { name: 'Rapid Experimentation', level: 90 },
      { name: 'Product Direction & Roadmapping', level: 85 },
      { name: 'User Experience Thinking', level: 88 },
      { name: 'Technical Creativity', level: 90 },
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={sectionReveal}
          className="mb-20 text-center lg:text-left relative z-20"
        >
          <div className="text-xs uppercase tracking-widest text-purple-400 font-bold font-space mb-3">
            Competency Dashboard
          </div>
          <h2 className="font-space font-extrabold text-4xl md:text-6xl text-slate-100 tracking-tight">
            BUILDER CAPABILITIES
          </h2>
          <div className="w-[120px] h-[2px] bg-gradient-to-r from-purple-500 to-indigo-500 mt-6 mx-auto lg:mx-0" />
        </motion.div>

        {/* Dashboard Grid */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer(0.15)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
        >
          {SKILL_GROUPS.map((group, gIdx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={gIdx}
                variants={sectionReveal}
                className="glass-panel rounded-3xl p-6 md:p-8 border-white/05 hover:border-white/10 hover:shadow-[0_12px_40px_rgba(139,92,246,0.05)] transition-all duration-500 select-none group flex flex-col justify-between h-full"
              >
                <div>
                  {/* Title & Icon Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-2xl glass-panel border-white/10 text-purple-400 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="font-space font-extrabold text-[15px] xl:text-[16px] text-slate-100 tracking-tight uppercase leading-snug">
                        {group.title}
                      </h3>
                      <div className="w-[40px] h-[1px] bg-purple-500/50 mt-1" />
                    </div>
                  </div>

                  <p className="text-slate-400 text-xs md:text-sm font-sans font-light leading-relaxed mb-8">
                    {group.description}
                  </p>
                </div>

                {/* Progress bars list */}
                <div className="space-y-6">
                  {group.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="space-y-2">
                      <div className="flex justify-between text-xs font-sans tracking-wide">
                        <span className="text-slate-300 font-light">{skill.name}</span>
                        <span className="text-purple-400 font-semibold">{skill.level}%</span>
                      </div>
                      
                      {/* Premium Bar Backtrack */}
                      <div className="w-full h-1.5 rounded-full bg-white/05 overflow-hidden border border-white/05 relative">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, ease: 'easeOut', delay: 0.2 }}
                          className="h-full rounded-full bg-gradient-to-r from-purple-500 via-indigo-500 to-slate-400 relative"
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
