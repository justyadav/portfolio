import { useEffect, useRef, useState } from 'react';
import { portfolioConfig, type NavItem } from '../config/portfolio';

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return reduced;
}

export function usePortfolioTracking() {
  const [activeSection, setActiveSection] = useState<NavItem['id']>('about');
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const scrollProgressRef = useRef<number>(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -((e.clientY / window.innerHeight) * 2 - 1),
      };
    };

    const handleScroll = () => {
      const heroSpan = Math.max(window.innerHeight, 1);
      scrollProgressRef.current = Math.min(1, window.scrollY / heroSpan);

      const sectionIds = portfolioConfig.navigation.map((n) => n.id);
      const scrollMarker = window.scrollY + window.innerHeight * 0.35;

      let current: NavItem['id'] = 'about';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return { activeSection, pointerRef, scrollProgressRef };
}
