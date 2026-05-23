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
  depth: number; // 0.5 to 2.5 (larger is closer, experiencing higher blur & speed)
  glow: boolean;
  angle: number; // Organic wave oscillation reference angle
  angleSpeed: number;
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, rx: 0, ry: 0 }); // Mouse coordinate interpolation
  const tier = usePerformanceTier();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let time = 0;
    
    // Scale particle count dynamically to maintain Locked 60 FPS
    const particleCount = tier === 'HIGH' ? 90 : tier === 'MEDIUM' ? 45 : 15;

    const resizeCanvas = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      const w = window.innerWidth;
      const h = window.innerHeight;

      for (let i = 0; i < particleCount; i++) {
        const depth = Math.random() * 2.0 + 0.5; // Layered depth
        
        // Microscopic sharp dust stars vs soft volumetric bubbles
        const isForeground = depth > 1.8;
        const size = isForeground 
          ? (Math.random() * 4 + 6) // Foreground: Large but very soft
          : (Math.random() * 0.5 + 0.4); // Background: Ultra microscopic sharp dust stars (0.4px - 0.9px)
          
        const glow = Math.random() > 0.85 && tier === 'HIGH' && !isForeground;
        const alpha = isForeground 
          ? (Math.random() * 0.03 + 0.02) // Foreground: extremely light (0.02 - 0.05)
          : (Math.random() * 0.35 + 0.15); // Background: standard dust (0.15 - 0.5)

        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          originX: 0,
          originY: 0,
          size,
          vx: (Math.random() - 0.5) * 0.08 * (depth * 0.7),
          vy: (Math.random() - 0.5) * 0.08 * (depth * 0.7),
          alpha,
          depth,
          glow,
          angle: Math.random() * Math.PI * 2,
          angleSpeed: (Math.random() - 0.5) * 0.004,
        });

        particles[i].originX = particles[i].x;
        particles[i].originY = particles[i].y;
      }
    };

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
      time += 1;

      ctx.clearRect(0, 0, w, h);

      // Smooth coordinate interpolation (inertia)
      mouseRef.current.rx += (mouseRef.current.x - mouseRef.current.rx) * 0.05;
      mouseRef.current.ry += (mouseRef.current.y - mouseRef.current.ry) * 0.05;

      particles.forEach((p) => {
        // Oscillation angle updates
        p.angle += p.angleSpeed;

        // Combine base velocity with organic sinusoidal turbulence
        const waveX = Math.sin(p.angle + time * 0.004) * 0.06 * p.depth;
        const waveY = Math.cos(p.angle + time * 0.004) * 0.06 * p.depth;

        p.x += p.vx + waveX;
        p.y += p.vy + waveY;

        // Wrap around screen boundaries smoothly
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        // Dynamic mouse repulsion physics
        if (tier !== 'LOW') {
          const dx = p.x - mouseRef.current.rx;
          const dy = p.y - mouseRef.current.ry;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const activeRadius = 120 * p.depth;

          if (dist < activeRadius) {
            const force = (activeRadius - dist) / activeRadius;
            const forceAngle = Math.atan2(dy, dx);
            
            p.x += Math.cos(forceAngle) * force * 1.5 * p.depth;
            p.y += Math.sin(forceAngle) * force * 1.5 * p.depth;
          }
        }

        // Parallax depth offset mapping
        const parallaxX = (mouseRef.current.rx - w / 2) * 0.01 * p.depth;
        const parallaxY = (mouseRef.current.ry - h / 2) * 0.01 * p.depth;

        const renderX = p.x + parallaxX;
        const renderY = p.y + parallaxY;

        // Volumetric Lens Blur rendering (Cheaper alternative: concentric circles representing blur core)
        if (p.depth > 1.8 && tier === 'HIGH') {
          // Draw outer blurred bubble layer
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.12})`;
          ctx.beginPath();
          ctx.arc(renderX, renderY, p.size, 0, Math.PI * 2);
          ctx.fill();
          
          // Draw inner softer core
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 0.4})`;
          ctx.beginPath();
          ctx.arc(renderX, renderY, p.size * 0.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.glow && tier === 'HIGH') {
          // Draw outer glow sphere
          ctx.fillStyle = `rgba(139, 92, 246, ${p.alpha * 0.22})`;
          ctx.beginPath();
          ctx.arc(renderX, renderY, p.size * 3.2, 0, Math.PI * 2);
          ctx.fill();
          
          // Draw inner bright core
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha * 1.3})`;
          ctx.beginPath();
          ctx.arc(renderX, renderY, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Standard dust particles - extremely fast single-fill rendering
          ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
          ctx.beginPath();
          ctx.arc(renderX, renderY, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Atmospheric twilight violet connecting webs (High performance tier only)
      if (tier === 'HIGH') {
        ctx.shadowBlur = 0;
        ctx.lineWidth = 0.5;
        for (let i = 0; i < particles.length; i++) {
          for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];
            
            // Do not connect foreground blurred bubbles to keep focus crisp
            if (p1.depth > 1.8 || p2.depth > 1.8) continue;
            if (p1.depth < 1.3 || p2.depth < 1.3) continue;

            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist < 70) {
              const alpha = (1 - dist / 70) * 0.04;
              ctx.beginPath();
              ctx.moveTo(p1.x + (mouseRef.current.rx - w/2) * 0.01 * p1.depth, p1.y + (mouseRef.current.ry - h/2) * 0.01 * p1.depth);
              ctx.lineTo(p2.x + (mouseRef.current.rx - w/2) * 0.01 * p2.depth, p2.y + (mouseRef.current.ry - h/2) * 0.01 * p2.depth);
              ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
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
