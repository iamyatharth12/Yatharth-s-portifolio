import { Variants } from 'framer-motion';

// Centralized reusable Framer Motion architecture
export const staggerContainer = (staggerChildren = 0.1, delayChildren = 0): Variants => ({
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
});

export const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 20,
    },
  },
};

export const sectionReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 70,
      damping: 18,
      duration: 0.8,
    },
  },
};

export const glassReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
    backdropFilter: 'blur(0px)',
  },
  show: {
    opacity: 1,
    scale: 1,
    backdropFilter: 'blur(24px)',
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 20,
      duration: 1,
    },
  },
};

export const navbarEntrance: Variants = {
  hidden: {
    opacity: 0,
    y: -30,
    scale: 0.9,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 20,
      delay: 0.2,
    },
  },
};

export const heroLetterAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 80,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 15,
    },
  },
};

export const hoverLift = {
  idle: { y: 0, scale: 1 },
  hover: {
    y: -8,
    scale: 1.02,
    transition: {
      type: 'spring',
      stiffness: 300,
      damping: 15,
    },
  },
};

export const projectCardHover = {
  rest: {
    y: 0,
    scale: 1,
    boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.5)',
  },
  hover: {
    y: -12,
    scale: 1.025,
    boxShadow: '0px 20px 40px rgba(6, 182, 212, 0.15)',
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 18,
    },
  },
};

export const contactCTAAnimation: Variants = {
  idle: { scale: 1 },
  hover: {
    scale: 1.05,
    boxShadow: '0px 0px 25px rgba(59, 130, 246, 0.5)',
    transition: {
      type: 'spring',
      stiffness: 400,
      damping: 10,
    },
  },
  tap: { scale: 0.95 },
};
