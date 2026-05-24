import { Variants } from 'framer-motion';

// Centralized reusable Framer Motion architecture with premium Awwwards easing
export const EASE_CB = [0.16, 1, 0.3, 1] as const; // Easing curve for elite cinematic motions

export const staggerContainer = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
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
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 90,
      damping: 18,
    },
  },
};

export const sectionReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 50,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 80,
      damping: 20,
      duration: 0.8,
    },
  },
};

export const glassReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.97,
    backdropFilter: 'blur(0px)',
  },
  show: {
    opacity: 1,
    scale: 1,
    backdropFilter: 'blur(28px)',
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
    y: -25,
    scale: 0.95,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 110,
      damping: 22,
      delay: 0.15,
    },
  },
};

export const heroLetterAnimation: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 110,
      damping: 16,
    },
  },
};

// 3D spring tilt card settings
export const hoverTilt = {
  rest: { rotateX: 0, rotateY: 0, scale: 1, z: 0 },
  hover: {
    scale: 1.015,
    z: 30,
    transition: {
      type: 'spring',
      stiffness: 150,
      damping: 20,
    },
  },
};

// Gentle scale-down/up animation matching visual compression ratios
export const smoothScale = {
  rest: { scale: 1 },
  hover: { 
    scale: 1.025,
    transition: {
      type: 'spring',
      stiffness: 200,
      damping: 18,
    }
  }
};

// Non-linear premium opacity curves for absolute realism
export const cinematicOpacity: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.8,
      ease: EASE_CB,
    },
  },
};

// Magnetic proximity spring properties for ultra-tactile navigation elements
export const magneticHover = {
  rest: { x: 0, y: 0 },
  hover: {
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
    y: -10,
    scale: 1.02,
    boxShadow: '0px 20px 40px rgba(139, 92, 246, 0.12)',
    transition: {
      type: 'spring',
      stiffness: 180,
      damping: 20,
    },
  },
};

export const contactCTAAnimation: Variants = {
  idle: { scale: 1 },
  hover: {
    scale: 1.04,
    boxShadow: '0px 0px 30px rgba(139, 92, 246, 0.4)',
    transition: {
      type: 'spring',
      stiffness: 350,
      damping: 12,
    },
  },
  tap: { scale: 0.96 },
};

