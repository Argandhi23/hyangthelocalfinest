import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import Lenis from 'lenis';
import { LenisContext } from '../lib/lenisContext';

/**
 * Pure lightweight Lenis smooth wheel provider (zero GSAP ticker bloat).
 * Desktop gets weighted editorial wheel glide; mobile retains native 120Hz touch inertia
 * while programmatic scrollTo unlocks smoothly across both mobile and desktop.
 */
export function LenisProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.92,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const stop = useCallback(() => {
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    lenisRef.current?.start();
  }, []);

  const scrollTo = useCallback(
    (target: string | HTMLElement | number, offset = 0) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.start();
        lenis.scrollTo(target, { offset, duration: 1.05, force: true });
        return;
      }

      if (typeof target === 'number') {
        window.scrollTo({
          top: Math.max(0, target + offset),
          behavior: 'smooth',
        });
        return;
      }

      const el =
        typeof target === 'string' ? document.querySelector(target) : target;
      if (el) {
        const top = Math.max(
          0,
          el.getBoundingClientRect().top + window.scrollY + offset,
        );
        window.scrollTo({ top, behavior: 'smooth' });
      }
    },
    [],
  );

  return (
    <LenisContext.Provider value={{ stop, start, scrollTo }}>
      {children}
    </LenisContext.Provider>
  );
}
