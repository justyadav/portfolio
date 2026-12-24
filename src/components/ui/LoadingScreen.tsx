import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onComplete: () => void;
  reducedMotion: boolean;
}

const CHUNK_STAGES = [
  'Initializing End Dimension...',
  'Loading Obsidian Chunks...',
  'Mounting Custom Player Rig...',
  'Entering Yaduvanshi1816_ World...',
];

export function LoadingScreen({ onComplete, reducedMotion }: LoadingScreenProps) {
  const [progress, setProgress] = useState(() => (reducedMotion ? 100 : 0));
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (reducedMotion) {
      const t = setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 220);
      return () => clearTimeout(t);
    }

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, reducedMotion]);

  const stageIndex = Math.min(
    CHUNK_STAGES.length - 1,
    Math.floor((progress / 100) * CHUNK_STAGES.length),
  );

  // 4x4 Minecraft-style terrain chunk generation grid
  const filledCells = Math.round((progress / 100) * 16);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] bg-[#07060b] flex flex-col items-center justify-center px-6"
          role="status"
          aria-live="polite"
          aria-label="Loading End Dimension"
        >
          <div className="w-full max-w-xs flex flex-col items-center">
            {/* 4x4 Chunk Grid */}
            <div className="grid grid-cols-4 gap-1.5 p-2.5 bg-[#0e0b16] border border-purple-500/25 mb-6">
              {Array.from({ length: 16 }).map((_, idx) => {
                const active = idx < filledCells;
                const isCore = idx === 5 || idx === 6 || idx === 9 || idx === 10;
                return (
                  <div
                    key={idx}
                    className={`w-4 h-4 transition-colors duration-150 ${
                      active
                        ? isCore
                          ? 'bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]'
                          : 'bg-purple-900/90 border border-purple-400/30'
                        : 'bg-[#171324]'
                    }`}
                  />
                );
              })}
            </div>

            <div className="font-mono text-xs tracking-widest text-purple-300 uppercase mb-2">
              {CHUNK_STAGES[stageIndex]}
            </div>

            {/* Minecraft-inspired crisp progress bar */}
            <div className="w-full h-2 bg-[#13101d] border border-purple-500/25 p-0.5">
              <div
                className="h-full bg-purple-500 transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="mt-2.5 flex items-center justify-between w-full font-mono text-[11px] text-zinc-500">
              <span>YADUVANSHI1816_</span>
              <span>{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
