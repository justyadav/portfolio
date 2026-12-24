import { useEffect, useRef, useState } from 'react';

export function EndermanCursor({ reducedMotion }: { reducedMotion: boolean }) {
  const [enabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  });
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isPointer, setIsPointer] = useState(false);

  useEffect(() => {
    if (reducedMotion || !enabled || typeof window === 'undefined') return;

    document.body.classList.add('custom-cursor-enabled');

    let rafId = 0;
    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = e.target as HTMLElement | null;
      const interactive =
        Boolean(el?.closest('a, button, input, textarea, [role="button"]')) ||
        document.body.dataset.hoverInteractive === 'true';
      setIsPointer(interactive);
    };

    const onMouseLeave = () => {
      targetX = -100;
      targetY = -100;
    };

    const loop = () => {
      currentX += (targetX - currentX) * 0.35;
      currentY += (targetY - currentY) * 0.35;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      }
      rafId = requestAnimationFrame(loop);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      document.body.classList.remove('custom-cursor-enabled');
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion, enabled]);

  if (!enabled || reducedMotion) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="fixed top-0 left-0 z-[90] pointer-events-none -translate-x-1/2 -translate-y-1/2 will-change-transform"
    >
      <div
        className={`relative flex items-center justify-center transition-all duration-150 ${
          isPointer ? 'w-7 h-7' : 'w-5 h-5'
        }`}
      >
        {/* 4 Minecraft crosshair corner brackets */}
        <span className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-purple-400" />
        <span className="absolute top-0 right-0 w-1.5 h-1.5 border-t border-r border-purple-400" />
        <span className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b border-l border-purple-400" />
        <span className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b border-r border-purple-400" />
        <span
          className={`block transition-all duration-150 ${
            isPointer ? 'w-1.5 h-1.5 bg-purple-300' : 'w-1 h-1 bg-purple-400/90'
          }`}
        />
      </div>
    </div>
  );
}
