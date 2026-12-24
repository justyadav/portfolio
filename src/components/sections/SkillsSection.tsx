import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Code2, Cpu, Globe, Shield, Smartphone } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';

interface SkillsSectionProps {
  onSlotSelect?: () => void;
}

const DECK_ICONS = [Cpu, Shield, Globe, Code2, Smartphone];

export function SkillsSection({ onSlotSelect }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeDeckIndex, setActiveDeckIndex] = useState(0);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false,
  );

  const decks = portfolioConfig.skillDecks;

  // Reliable window scroll listener so scrolling down while pinned smoothly cycles cards 0 -> 4
  useEffect(() => {
    let rafId = 0;
    const stickyTop = 74;
    const updateFromScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
      const traveled = stickyTop - rect.top;
      const progress = Math.min(1, Math.max(0, traveled / scrollable));
      const idx = Math.min(decks.length - 1, Math.max(0, Math.floor(progress * decks.length)));
      setActiveDeckIndex((prev) => (prev === idx ? prev : idx));
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateFromScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateFromScroll();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [decks.length]);

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleDeckSelect = (index: number) => {
    setActiveDeckIndex(index);
    onSlotSelect?.();
  };

  const handlePrev = () => {
    setActiveDeckIndex((prev) => (prev - 1 + decks.length) % decks.length);
    onSlotSelect?.();
  };

  const handleNext = () => {
    setActiveDeckIndex((prev) => (prev + 1) % decks.length);
    onSlotSelect?.();
  };

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="scroll-mt-[84px] relative bg-[#f7f4ef] sm:min-h-[260vh] py-16 sm:py-0"
    >
      <div className="sm:sticky sm:top-[74px] sm:min-h-[calc(100vh-74px)] flex items-center overflow-hidden">
        <div className="w-full max-w-[1240px] mx-auto px-6 py-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="font-display text-3xl sm:text-[44px] font-extrabold tracking-tight text-[#141320] leading-[1.1]">
              My Skills
            </h2>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline-block font-mono tabular-nums text-xs font-semibold text-[#7c3aed] min-w-[52px] text-right">
                0{activeDeckIndex + 1} / 0{decks.length}
              </span>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous skill card"
                className="w-10 h-10 rounded-full bg-white border border-[#141320]/12 shadow-sm flex items-center justify-center text-[#141320] hover:bg-[#7c3aed] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next skill card"
                className="w-10 h-10 rounded-full bg-white border border-[#141320]/12 shadow-sm flex items-center justify-center text-[#141320] hover:bg-[#7c3aed] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Centered 3D Fanned Card Stack (Changes smoothly as you scroll down) */}
          <div
            className="hidden sm:flex items-center justify-center relative h-[400px]"
            style={{ perspective: '1400px' }}
          >

            {decks.map((deck, idx) => {
              const offset = idx - activeDeckIndex;
              const absOffset = Math.abs(offset);
              const Icon = DECK_ICONS[idx % DECK_ICONS.length];
              const isActive = idx === activeDeckIndex;
              const spread = isCompact ? 130 : 180;

              return (
                <motion.button
                  key={deck.id}
                  type="button"
                  onClick={() => handleDeckSelect(idx)}
                  animate={{
                    x: offset * spread,
                    y: absOffset * 18,
                    rotate: offset * 6.5,
                    rotateY: offset * -8,
                    scale: isActive ? 1.04 : 0.9 - absOffset * 0.04,
                    zIndex: decks.length - absOffset,
                    opacity: absOffset > 2 ? 0.15 : 1 - absOffset * 0.14,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 190,
                    damping: 24,
                    mass: 0.85,
                  }}
                  className={`absolute w-[290px] sm:w-[330px] text-left bg-[#fffdf9] rounded-[26px] p-[18px] pb-[24px] border transition-shadow cursor-pointer overflow-hidden ${
                    isActive
                      ? 'border-[#1d232a]/20 shadow-[0_26px_54px_-14px_rgba(11,24,52,0.25)]'
                      : 'border-[#1d232a]/10 shadow-[0_14px_30px_-14px_rgba(11,24,52,0.14)] hover:border-[#1d232a]/30'
                  }`}
                >
                  {/* Card Header */}
                  <div
                    className="h-[104px] rounded-[18px] p-4 relative overflow-hidden flex items-center justify-end mb-4"
                    style={{ backgroundColor: deck.headerBg }}
                  >
                    <span className="relative z-10 w-11 h-11 rounded-2xl bg-white border-2 border-[#141320] shadow-[3px_3px_0_#141320] flex items-center justify-center">
                      <Icon className="w-5 h-5" style={{ color: deck.accentColor }} />
                    </span>
                  </div>

                  <h3 className="font-display text-[20px] font-bold text-[#141320] mb-1.5">
                    {deck.title}
                  </h3>
                  <p className="text-xs text-[#4b495f] leading-relaxed mb-4">{deck.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {deck.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ede9fe]/70 border border-[#7c3aed]/15 text-[11px] font-medium text-[#141320]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Mobile (<640px) Interactive Card */}
          <div className="sm:hidden">
            {(() => {
              const deck = decks[activeDeckIndex];
              const Icon = DECK_ICONS[activeDeckIndex % DECK_ICONS.length];
              return (
                <div className="bg-[#fffdf9] rounded-[24px] p-4 border border-[#141320]/12 shadow-md min-h-[268px]">
                  <div
                    className="h-[96px] rounded-[16px] p-4 flex items-center justify-end mb-3"
                    style={{ backgroundColor: deck.headerBg }}
                  >
                    <span className="w-9 h-9 rounded-xl bg-white border-2 border-[#141320] flex items-center justify-center">
                      <Icon className="w-4 h-4" style={{ color: deck.accentColor }} />
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#141320] mb-1">
                    {deck.title}
                  </h3>
                  <p className="text-xs text-[#4b495f] leading-relaxed mb-3">{deck.summary}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {deck.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ede9fe]/70 text-[11px] font-medium text-[#141320]"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#7c3aed]" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </section>
  );
}
