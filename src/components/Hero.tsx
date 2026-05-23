'use client';

import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useSpring } from 'framer-motion';
import { staggerContainer, fadeUp, heroLetterAnimation, glassReveal } from '../lib/motion';
import { Terminal, ChevronRight, Download } from 'lucide-react';

export default function Hero() {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Spring configurations for hyper-smooth Apple Vision Pro tilt physics
  const rotateX = useSpring(0, { stiffness: 120, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 120, damping: 20 });
  
  // Custom spotlight position tracking
  const mouseX = useSpring(0, { stiffness: 150, damping: 25 });
  const mouseY = useSpring(0, { stiffness: 150, damping: 25 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    // Relative coordinates within the card
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate rotation limits (+/- 8deg)
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotX = ((y - centerY) / centerY) * -8;
    const rotY = ((x - centerX) / centerX) * 8;
    
    rotateX.set(rotX);
    rotateY.set(rotY);

    // Save absolute coordinates inside CSS vars for spotlight shader mapping
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  // Convert springs into CSS templates
  const tiltStyle = useMotionTemplate`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  const glowStyle = useMotionTemplate`radial-gradient(350px circle at ${mouseX}px ${mouseY}px, rgba(6, 182, 212, 0.12), transparent 80%)`;

  // Letter animations splitting the main cinematic taglines
  const titleLine1 = "WEAVING CODE".split("");
  const titleLine2 = "INTO DIGITAL ART".split("");

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex flex-col justify-center items-center px-4 overflow-hidden pt-28 md:pt-20"
    >
      {/* Visual Depth Indicators */}
      <div className="absolute top-[30%] left-[10%] w-[1px] h-[120px] bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent pointer-events-none hidden md:block" />
      <div className="absolute bottom-[20%] right-[10%] w-[1px] h-[120px] bg-gradient-to-b from-transparent via-blue-500/30 to-transparent pointer-events-none hidden md:block" />

      <motion.div
        variants={staggerContainer(0.06, 0.4)}
        initial="hidden"
        animate="show"
        className="w-full max-w-6xl flex flex-col justify-center items-center text-center relative z-20"
      >
        {/* Futuristic Sub-Label */}
        <motion.div 
          variants={fadeUp}
          className="flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-cyan-500/20 bg-cyan-950/20 text-cyan-400 text-xs font-semibold uppercase tracking-widest select-none shadow-sm"
        >
          <Terminal className="w-3.5 h-3.5 animate-pulse" />
          <span>Awwwards-Level Product Engineer</span>
        </motion.div>

        {/* Massive Cinematic Typography */}
        <h1 className="font-space font-extrabold text-4xl sm:text-6xl md:text-8xl lg:text-9xl leading-[0.9] tracking-tight mb-8 select-none">
          <span className="block text-slate-100 overflow-hidden py-2">
            {titleLine1.map((char, index) => (
              <motion.span
                key={index}
                variants={heroLetterAnimation}
                className="inline-block origin-bottom"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500 overflow-hidden py-2">
            {titleLine2.map((char, index) => (
              <motion.span
                key={index}
                variants={heroLetterAnimation}
                className="inline-block origin-bottom"
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
          </span>
        </h1>

        {/* Vision Pro Liquid Glass Content Card */}
        <motion.div
          variants={glassReveal}
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{ transform: tiltStyle, transformStyle: 'preserve-3d' }}
          className="glass-panel max-w-2xl rounded-2xl p-6 md:p-8 text-left mb-10 cursor-pointer select-none group border-white/10"
        >
          {/* Speck spotlight shader */}
          <motion.div 
            style={{ background: glowStyle }}
            className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" 
          />
          
          <div className="relative z-10" style={{ transform: 'translateZ(30px)' }}>
            <h3 className="font-space text-lg font-bold text-cyan-300 mb-2 uppercase tracking-wide flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
              Sophisticated Architecture
            </h3>
            <p className="text-slate-300 text-sm md:text-base leading-relaxed font-sans font-light">
              I build immersive, cinematic interfaces and premium software assets. By blending advanced visual composition with rigorous frontend engineering, I design custom digital assets that capture attention and convert at scale.
            </p>
          </div>
        </motion.div>

        {/* Premium CTA Buttons */}
        <motion.div 
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center gap-4 relative z-10"
        >
          <a
            href="#projects"
            className="group px-8 py-3.5 rounded-full font-semibold text-sm uppercase tracking-wider text-black bg-white hover:bg-slate-100 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 shadow-[0_4px_30px_rgba(255,255,255,0.15)]"
          >
            Explore Projects
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-full font-semibold text-sm uppercase tracking-wider text-slate-300 hover:text-white glass-panel hover:bg-white/05 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-2 border-white/15"
          >
            <Download className="w-4 h-4" />
            Secure Resume
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
