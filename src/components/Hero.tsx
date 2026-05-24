'use client';

import React, { useRef } from 'react';
import { motion, useSpring, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import { staggerContainer, fadeUp, glassReveal } from '../lib/motion';
import { Terminal, ChevronRight, Download, Activity, Globe } from 'lucide-react';
import Magnetic from './Magnetic';

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Real-time scroll mapping for Awwwards-level cinematic compression
  const { scrollY } = useScroll();
  const heroScale = useTransform(scrollY, [0, 600], [1, 0.93]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);
  
  // Spring configurations for hyper-smooth Apple Vision Pro tilt physics
  const rotateX = useSpring(0, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 20 });
  const mouseX = useSpring(0, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Relative cursor coordinates within the card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate rotation limits (+/- 7deg)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * -7;
    const rotY = ((x - centerX) / centerX) * 7;
    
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
  const glowStyle = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(139, 92, 246, 0.1), transparent 80%)`;

  // Sophisticated Awwwards-style Clip-Path Mask Variants
  const clipMaskReveal = {
    hidden: { clipPath: 'inset(100% 0% 0% 0%)', y: 40 },
    show: { 
      clipPath: 'inset(0% 0% 0% 0%)', 
      y: 0,
      transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const } 
    }
  };

  const titleLine1 = "ENGINEERING SYSTEMS".split("");
  const titleLine2 = "BUILDING PRODUCTS".split("");

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden pt-32 lg:pt-20 select-none"
    >
      {/* Handcrafted Visual Margins & Coordinate Anchors */}
      <div className="absolute left-6 top-[35%] bottom-[35%] w-[1px] bg-white/05 hidden xl:flex flex-col justify-between items-center py-4 text-[9px] font-mono tracking-[0.25em] text-slate-500/60 uppercase select-none">
        <span className="rotate-90 origin-left translate-x-2">SYS.INIT.ACTIVE</span>
        <Globe className="w-3.5 h-3.5 text-purple-500/40 animate-pulse" />
        <span className="rotate-90 origin-left translate-x-2">40.7128° N, 74.0060° W</span>
      </div>

      <div className="absolute right-6 top-[35%] bottom-[35%] w-[1px] bg-white/05 hidden xl:flex flex-col justify-between items-center py-4 text-[9px] font-mono tracking-[0.25em] text-slate-500/60 uppercase select-none">
        <span className="rotate-90 origin-left translate-x-2">PORTFOLIO_V1.0</span>
        <Activity className="w-3.5 h-3.5 text-indigo-500/40" />
        <span className="rotate-90 origin-left translate-x-2">2026 // ED.09 // CLSFD</span>
      </div>

      <motion.div
        variants={staggerContainer(0.08, 0.2)}
        initial="hidden"
        animate="show"
        style={{ scale: heroScale, opacity: heroOpacity }}
        className="w-full max-w-6xl relative z-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
      >
        
        {/* Left Column: Left-Aligned Cinematic Headings (Spans 7 cols on large screens) */}
        <div className="lg:col-span-7 flex flex-col items-start text-left relative z-20">
          
          {/* Subtle Dynamic Metadata Sub-Label */}
          <motion.div 
            variants={fadeUp}
            className="flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-purple-500/10 bg-purple-950/15 text-purple-300 text-[10px] font-bold uppercase tracking-[0.2em]"
          >
            <Terminal className="w-3.5 h-3.5 animate-pulse" />
            <span>Experimental Technologist // c0mrade</span>
          </motion.div>

          {/* Asymmetric Typography Composition with Slit Clip-Path Masks */}
          <h1 className="font-space font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight mb-8 select-none">
            <span className="block overflow-hidden py-1 tracking-tighter">
              <motion.span
                variants={clipMaskReveal}
                className="inline-block text-slate-100"
              >
                {titleLine1.join("")}
              </motion.span>
            </span>
            <span className="block overflow-hidden py-1 tracking-wide mt-[-8px] sm:mt-[-16px]">
              <motion.span
                variants={clipMaskReveal}
                className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-indigo-500 to-slate-400"
              >
                {titleLine2.join("")}
              </motion.span>
            </span>
          </h1>

          {/* Action CTAs Wrapped in Proximity Spring Attraction Wrappers */}
          <motion.div 
            variants={fadeUp}
            className="flex flex-col sm:flex-row items-center gap-4 relative z-10 w-full sm:w-auto"
          >
            <Magnetic range={50}>
              <a
                href="#projects"
                className="w-full sm:w-auto group px-8 py-3.5 rounded-full font-semibold text-xs md:text-sm uppercase tracking-wider text-black bg-white hover:bg-slate-100 transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_4px_30px_rgba(255,255,255,0.08)] cursor-pointer"
              >
                Explore Deployments
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </Magnetic>
            
            <Magnetic range={50}>
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-3.5 rounded-full font-semibold text-xs md:text-sm uppercase tracking-wider text-slate-300 hover:text-white glass-panel hover:bg-white/05 transition-all duration-300 flex items-center justify-center gap-2 border-white/10 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Secure Resume
              </a>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right Column: Off-Center Glass Specular Dashboard Panel (Spans 5 cols) */}
        <div className="lg:col-span-5 relative flex justify-center lg:justify-end lg:mt-0 mt-8">
          <motion.div
            variants={glassReveal}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transform: tiltStyle, transformStyle: 'preserve-3d' }}
            className="glass-panel glass-sweep w-full max-w-[420px] rounded-3xl p-6 md:p-8 text-left cursor-pointer border-white/10 select-none group lg:translate-y-12 lg:translate-x-6"
          >
            {/* Spec spotlight shader */}
            <motion.div 
              style={{ background: glowStyle }}
              className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" 
            />
            
            <div className="relative z-10" style={{ transform: 'translateZ(35px)' }}>
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-space text-xs font-bold text-purple-400 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
                  Product Creator
                </h3>
                <span className="text-[10px] font-mono text-slate-500/60">// SYS_ACTIVE</span>
              </div>
              
              <h4 className="font-space font-extrabold text-xl text-slate-100 tracking-tight mb-4">
                SOPHISTICATED COMPOSITIONS
              </h4>

              <p className="text-slate-300 text-xs md:text-sm leading-relaxed font-sans font-light mb-6">
                I engineer highly tactile web architectures that dissolve the boundary between design and software execution. Every single drop shadow, edge-lit border, and particle coordinates are composed to form premium products.
              </p>

              <div className="flex items-center gap-6 pt-4 border-t border-white/05">
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">FPS sampler</div>
                  <div className="font-space font-bold text-sm text-purple-300 uppercase tracking-wider">60 FPS LOCKED</div>
                </div>
                <div>
                  <div className="text-[10px] font-mono text-slate-500 uppercase tracking-wider mb-1">core web vitals</div>
                  <div className="font-space font-bold text-sm text-indigo-300 uppercase tracking-wider">99% PASSED</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

      </motion.div>
    </section>
  );
}
