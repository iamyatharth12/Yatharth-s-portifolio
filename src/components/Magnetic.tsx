'use client';

import React, { useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';

interface MagneticProps {
  children: React.ReactElement;
  range?: number; // Attraction trigger boundary radius in pixels
}

export default function Magnetic({ children, range = 45 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Set up low-level motion values
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Bind high-end organic springs
  const springX = useSpring(x, { stiffness: 80, damping: 12, mass: 0.8 });
  const springY = useSpring(y, { stiffness: 80, damping: 12, mass: 0.8 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Core center position coordinates
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Proximity distance offset
    const dx = clientX - centerX;
    const dy = clientY - centerY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < range) {
      // Pull element toward cursor (relative strength)
      x.set(dx * 0.45);
      y.set(dy * 0.45);
    } else {
      // Soft release
      x.set(0);
      y.set(0);
    }
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}
