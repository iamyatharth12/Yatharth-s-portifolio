'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { navbarEntrance } from '../lib/motion';
import { Terminal, Briefcase, User, Cpu, Mail } from 'lucide-react';
import Magnetic from './Magnetic';

const NAV_ITEMS = [
  { label: 'Hero', href: '#hero', icon: Terminal },
  { label: 'Projects', href: '#projects', icon: Briefcase },
  { label: 'About', href: '#about', icon: User },
  { label: 'Skills', href: '#skills', icon: Cpu },
  { label: 'Contact', href: '#contact', icon: Mail },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Simple intersection tracker
      const sections = NAV_ITEMS.map(item => item.href.slice(1));
      const scrollPos = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.slice(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      variants={navbarEntrance}
      initial="hidden"
      animate="show"
      className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
    >
      <nav 
        className={`glass-panel rounded-full px-4 py-2.5 transition-all duration-500 ease-out flex items-center gap-1 md:gap-3 ${
          scrolled ? 'scale-95 bg-black/40 border-white/05 shadow-2xl backdrop-blur-3xl' : 'scale-100 bg-white/[0.02]'
        }`}
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.href.slice(1);
          const Icon = item.icon;

          return (
            <Magnetic key={item.label} range={38}>
              <a
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className={`relative px-4 py-2 rounded-full text-xs md:text-sm font-medium tracking-wide uppercase transition-colors duration-300 flex items-center gap-2 select-none group cursor-pointer ${
                  isActive ? 'text-purple-300' : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{item.label}</span>

                {/* Hover bubble overlay effect */}
                <span className="absolute inset-0 rounded-full bg-white/05 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                {/* Active pill background */}
                {isActive && (
                  <motion.div
                    layoutId="activePill"
                    className="absolute inset-0 bg-gradient-to-r from-purple-500/15 to-indigo-500/20 rounded-full border border-purple-500/25 -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            </Magnetic>
          );
        })}
      </nav>
    </motion.header>
  );
}
