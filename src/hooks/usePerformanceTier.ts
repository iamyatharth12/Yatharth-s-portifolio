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

    // If already detected as LOW, no need to sample frame rate
    if (detectedTier === 'LOW') return;

    // 4. Real-time active FPS performance sampling (1.5-second loop)
    let frameCount = 0;
    let startTime = performance.now();
    let rAFId: number;

    const sample = (now: number) => {
      frameCount++;
      const elapsed = now - startTime;

      if (elapsed >= 1500) {
        const fps = (frameCount * 1000) / elapsed;
        
        // If device has trouble maintaining a locked 60 FPS transition profile, dynamically step down
        if (fps < 48) {
          setTier('LOW');
        } else if (fps < 54 && detectedTier === 'HIGH') {
          setTier('MEDIUM');
        }
      } else {
        rAFId = requestAnimationFrame(sample);
      }
    };

    // Delay start slightly to bypass initial paint jitters / asset loading spikes
    const startTimeout = setTimeout(() => {
      // Ensure tab is active before sampling to avoid measuring background throttling
      if (document.visibilityState === 'visible') {
        rAFId = requestAnimationFrame(sample);
      }
    }, 150);

    return () => {
      clearTimeout(startTimeout);
      if (rAFId) cancelAnimationFrame(rAFId);
    };
  }, []);

  return tier;
}

