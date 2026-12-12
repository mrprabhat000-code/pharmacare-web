import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { MotionConfig } from 'motion/react';

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.35,
      autoRaf: false,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    // Intercept same-page hash anchors for ultra-smooth offset scrolling
    const handleAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;

      const dest = document.querySelector(hash) as HTMLElement | null;
      if (!dest) return;

      event.preventDefault();
      lenis.scrollTo(dest, {
        offset: -72,
        duration: 1.1,
      });

      if (window.history?.replaceState) {
        window.history.replaceState(null, '', hash);
      }
    };

    document.addEventListener('click', handleAnchorClick);

    // Handle initial URL hash if landed directly on a section
    if (window.location.hash) {
      const initialDest = document.querySelector(
        window.location.hash
      ) as HTMLElement | null;
      if (initialDest) {
        window.setTimeout(() => {
          lenis.scrollTo(initialDest, { offset: -72, immediate: false });
        }, 80);
      }
    }

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      if (rafId) window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
