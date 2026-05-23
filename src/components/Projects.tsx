'use client';

import React, { useRef, useState } from 'react';
import { motion, useSpring, useMotionTemplate } from 'framer-motion';
import { sectionReveal, staggerContainer } from '../lib/motion';
import { Briefcase, ExternalLink, Cpu, Target, ShieldCheck } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  challenge: string;
  role: string;
  stack: string[];
  outcome: string;
  accent: string;
  stats: string;
}

const PROJECTS_DATA: Project[] = [
  {
    id: 'aura',
    title: 'AURA SPATIAL WATCHES',
    category: 'Cinematic Luxury E-Commerce',
    challenge: 'Reimagining luxury timepiece retail through an immersive, high-fidelity 3D spatial web environment.',
    role: 'Lead Interaction Developer & WebGL Architect',
    stack: ['Next.js', 'Three.js', 'React Three Fiber', 'GLSL Shaders', 'GSAP'],
    outcome: 'Boosted online watch customizations by 42% and won CSSDA Site of the Day.',
    accent: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    stats: '+42% Sales',
  },
  {
    id: 'nexus',
    title: 'NEXUS SPATIAL ENGINE',
    category: 'Spatial Operating System',
    challenge: 'Designing a completely web-based spatial OS interface imitating Apple Vision Pro physics and window layering.',
    role: 'Lead Frontend Systems Engineer',
    stack: ['TypeScript', 'Tailwind CSS', 'Framer Motion', 'Web Workers', 'Zustand'],
    outcome: 'Maintained locked 60FPS fluid window drag and drops across older iPad and mobile viewports.',
    accent: 'from-purple-500/20 via-pink-500/10 to-transparent',
    stats: '60 FPS Active',
  },
  {
    id: 'sphere',
    title: 'SPHERE GENERATIVE ART',
    category: 'Web3 Generative Canvas',
    challenge: 'Engineering an interactive 10,000-particle canvas platform generating live smart contract art on minting.',
    role: 'Creative Technologist',
    stack: ['React', 'HTML5 Canvas', 'GLSL', 'Solidity', 'Ethers.js'],
    outcome: 'Handled over 5,000 concurrent generative drawings without a single client memory leak.',
    accent: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    stats: '5,000+ Mints',
  },
];

function ProjectCard({ project }: { project: Project }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Apple style smooth spring configurations
  const rotateX = useSpring(0, { stiffness: 100, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 100, damping: 20 });
  const mouseX = useSpring(0, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Tilt calculations
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * -5; // Subtle tilt limit
    const rotY = ((x - centerX) / centerX) * 5;
    
    rotateX.set(rotX);
    rotateY.set(rotY);
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const tiltStyle = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const glowStyle = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.05), transparent 80%)`;

  return (
    <motion.div
      variants={sectionReveal}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: tiltStyle, transformStyle: 'preserve-3d' }}
      className="glass-panel rounded-3xl p-6 md:p-10 mb-12 cursor-pointer relative z-10 border-white/05 overflow-hidden group select-none"
    >
      {/* Specular pointer tracker */}
      <motion.div 
        style={{ background: glowStyle }}
        className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" 
      />

      {/* Decorative background accent mesh */}
      <div className={`absolute top-0 right-0 w-[300px] h-[300px] rounded-full bg-gradient-to-bl ${project.accent} blur-[80px] pointer-events-none opacity-40 group-hover:opacity-60 transition-opacity duration-500 z-0`} />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" style={{ transform: 'translateZ(30px)' }}>
        {/* Specs Column */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-xs uppercase tracking-widest text-cyan-400 font-bold font-space px-3 py-1 rounded-full bg-cyan-950/20 border border-cyan-500/10">
                {project.category}
              </span>
              <span className="text-xs text-slate-500 font-medium font-sans">
                {project.stats}
              </span>
            </div>
            
            <h3 className="font-space font-extrabold text-2xl md:text-4xl text-slate-100 tracking-tight mb-6">
              {project.title}
            </h3>

            <div className="space-y-4 mb-6">
              <div className="flex items-start gap-3">
                <Target className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light">
                  <strong className="text-slate-200 font-medium">Challenge: </strong>
                  {project.challenge}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Briefcase className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light">
                  <strong className="text-slate-200 font-medium">My Role: </strong>
                  {project.role}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-cyan-400 mt-1 flex-shrink-0" />
                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light">
                  <strong className="text-slate-200 font-medium">Outcome: </strong>
                  {project.outcome}
                </p>
              </div>
            </div>
          </div>

          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-white/05">
            {project.stack.map((tech) => (
              <span 
                key={tech}
                className="text-[10px] md:text-xs font-semibold tracking-wider text-slate-400 uppercase bg-white/[0.02] border border-white/05 px-3 py-1 rounded-md"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Cinematic Preview Frame Column */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <div className="w-full max-w-[340px] aspect-[4/3] rounded-2xl glass-panel-dark border-white/05 flex flex-col justify-center items-center relative overflow-hidden group/preview select-none">
            {/* Visual ambient rings */}
            <div className="absolute w-[180px] h-[180px] rounded-full border border-cyan-500/10 group-hover/preview:scale-110 group-hover/preview:border-cyan-500/20 transition-all duration-700 ease-out" />
            <div className="absolute w-[100px] h-[100px] rounded-full border border-blue-500/10 group-hover/preview:scale-90 group-hover/preview:border-blue-500/20 transition-all duration-700 ease-out" />
            
            <Cpu className="w-10 h-10 text-cyan-400/60 group-hover/preview:text-cyan-400 group-hover/preview:scale-110 transition-all duration-500" />
            
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center z-20">
              <span className="text-[10px] font-space tracking-widest text-slate-500 uppercase">Interactive Build</span>
              <span className="p-2 rounded-full glass-panel border-white/10 group-hover/preview:bg-white group-hover/preview:text-black transition-colors duration-300">
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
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
          <div className="text-xs uppercase tracking-widest text-cyan-400 font-bold font-space mb-3">
            Selected Works
          </div>
          <h2 className="font-space font-extrabold text-4xl md:text-6xl text-slate-100 tracking-tight">
            CRAFTED DEPLOYMENTS
          </h2>
          <div className="w-[120px] h-[2px] bg-gradient-to-r from-cyan-500 to-blue-500 mt-6 mx-auto lg:mx-0" />
        </motion.div>

        {/* Projects List Container */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer(0.2)}
          className="relative z-10"
        >
          {PROJECTS_DATA.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
