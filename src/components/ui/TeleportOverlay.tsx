import { motion, AnimatePresence } from 'framer-motion';

const PARTICLES = [
  { x: '18%', y: '28%', delay: 0 },
  { x: '34%', y: '62%', delay: 0.04 },
  { x: '48%', y: '22%', delay: 0.02 },
  { x: '63%', y: '74%', delay: 0.05 },
  { x: '78%', y: '34%', delay: 0.03 },
  { x: '26%', y: '78%', delay: 0.06 },
  { x: '70%', y: '18%', delay: 0.01 },
  { x: '52%', y: '54%', delay: 0.04 },
];

export function TeleportOverlay({
  active,
  reducedMotion,
}: {
  active: boolean;
  reducedMotion: boolean;
}) {
  if (reducedMotion) return null;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          aria-hidden="true"
          className="fixed inset-0 z-[75] pointer-events-none overflow-hidden"
        >
          <div className="absolute inset-0 bg-purple-950/15" />
          {PARTICLES.map((p, idx) => (
            <motion.span
              key={idx}
              initial={{ opacity: 0, scale: 0.4, y: 8 }}
              animate={{ opacity: [0, 0.9, 0], scale: [0.5, 1.3, 0.6], y: -26 }}
              transition={{ duration: 0.42, delay: p.delay, ease: 'easeOut' }}
              style={{ left: p.x, top: p.y }}
              className="absolute w-2 h-2 bg-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.8)]"
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
