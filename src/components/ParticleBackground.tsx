'use client';

import React, { useEffect, useRef } from 'react';
import { usePerformanceTier } from '../hooks/usePerformanceTier';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  size: number;
  vx: number;
  vy: number;
  alpha: number;
  depth: number; // 0.5 to 2.0 (smaller is further away)
  glow: boolean;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 }); // Mouse position and reactive coordinates
  const tier = usePerformanceTier();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = tier === 'HIGH' ? 120 : tier === 'MEDIUM' ? 60 : 20;

    // Resize canvas to cover screen
    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
      initParticles();
    };

    // Initialize particles
    const initParticles = () => {
      particles = [];
      const w = window.innerWidth;
      const h = window.innerHeight;

      for (let i = 0; i < particleCount; i++) {
        const depth = Math.random() * 1.5 + 0.5; // Depth factor
        const size = (Math.random() * 2 + 1) * (depth * 0.8);
        const glow = Math.random() > 0.8 && tier === 'HIGH';

        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          originX: 0,
          originY: 0,
          size,
          vx: (Math.random() - 0.5) * 0.15 * (depth * 0.8),
          vy: (Math.random() - 0.5) * 0.15 * (depth * 0.8),
          alpha: Math.random() * 0.5 + 0.2,
          depth,
          glow,
        });
        
        // Save initial coordinates
        particles[i].originX = particles[i].x;
        particles[i].originY = particles[i].y;
      }
    };

    // Performance mouse listener
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    resizeCanvas();

    // Main animation loop
    const animate = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;

      ctx.clearRect(0, 0, w, h);

      // Smooth mouse coordinates interpolation
      mouseRef.current.rx += (mouseRef.current.x - mouseRef.current.rx) * 0.08;
      mouseRef.current.ry += (mouseRef.current.y - mouseRef.current.ry) * 0.08;

      particles.forEach((p) => {
        // Apply passive float drift
        p.x += p.vx;
        p.y += p.vy;

        // Wrap around screen boundaries
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        // Interactive mouse repulsion physics
        if (tier !== 'LOW') {
          const dx = p.x - mouseRef.current.rx;
          const dy = p.y - mouseRef.current.ry;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const activeRadius = 150 * p.depth; // Repel radius scales with particle depth

          if (dist < activeRadius) {
            const force = (activeRadius - dist) / activeRadius;
            const angle = Math.atan2(dy, dx);
            
            // Push away
            p.x += Math.cos(angle) * force * 2.5 * p.depth;
            p.y += Math.sin(angle) * force * 2.5 * p.depth;
          }
        }

        // Apply visual parallax offset based on interpolated mouse position
        const parallaxX = (mouseRef.current.rx - w / 2) * 0.015 * p.depth;
        const parallaxY = (mouseRef.current.ry - h / 2) * 0.015 * p.depth;

        const renderX = p.x + parallaxX;
        const renderY = p.y + parallaxY;

        // Draw particle
        ctx.beginPath();
        ctx.arc(renderX, renderY, p.size, 0, Math.PI * 2);
        
        if (p.glow) {
          ctx.shadowBlur = 12;
          ctx.shadowColor = 'rgba(6, 182, 212, 0.4)';
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 1.5})`;
        } else {
          ctx.shadowBlur = 0;
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        }
        
        ctx.fill();
      });

      // Simple visual lines connecting closer particles (High performance tier only)
      if (tier === 'HIGH') {
        ctx.shadowBlur = 0;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];
            
            // Only connect particles in matching high depth planes
            if (p1.depth < 1.2 || p2.depth < 1.2) continue;

            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 80) {
              const alpha = (1 - dist / 80) * 0.08;
              ctx.beginPath();
              ctx.moveTo(p1.x + (mouseRef.current.rx - w/2) * 0.015 * p1.depth, p1.y + (mouseRef.current.ry - h/2) * 0.015 * p1.depth);
              ctx.lineTo(p2.x + (mouseRef.current.rx - w/2) * 0.015 * p2.depth, p2.y + (mouseRef.current.ry - h/2) * 0.015 * p2.depth);
              ctx.strokeStyle = `rgba(6, 182, 212, ${alpha})`;
              ctx.lineWidth = 0.5;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [tier]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 block"
    />
  );
}
