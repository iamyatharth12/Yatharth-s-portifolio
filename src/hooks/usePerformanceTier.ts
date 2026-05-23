import { useEffect, useState } from 'react';

export type PerformanceTier = 'LOW' | 'MEDIUM' | 'HIGH';

export function usePerformanceTier(): PerformanceTier {
  const [tier, setTier] = useState<PerformanceTier>('HIGH');

  useEffect(() => {
    // 1. Check user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setTier('LOW');
      return;
    }

    // 2. Query device specs from browser API safely
    const nav = navigator as any;
    const memory = nav.deviceMemory || 8; // GB (default to high specs if undefined)
    const cores = nav.hardwareConcurrency || 4; // CPU cores

    let detectedTier: PerformanceTier = 'HIGH';

    if (memory <= 2 || cores <= 2) {
      detectedTier = 'LOW';
    } else if (memory <= 4 || cores <= 4) {
      detectedTier = 'MEDIUM';
    }

    // 3. Fallback check for mobile screen resolutions which are generally resource-constrained
    if (window.innerWidth < 768 && detectedTier === 'HIGH') {
      detectedTier = 'MEDIUM'; // Cap mobile devices at MEDIUM for high thermal efficiency
    }

    setTier(detectedTier);
  }, []);

  return tier;
}
