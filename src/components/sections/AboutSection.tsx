import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolioConfig } from '../../config/portfolio';

interface AboutSectionProps {
  onSlotSelect?: () => void;
}

export function AboutSection({ onSlotSelect }: AboutSectionProps) {
  const [noteIndex, setNoteIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const { about, media } = portfolioConfig;

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setNoteIndex((prev) => (prev + 1) % about.builderNotes.length);
    }, 3800);
    return () => window.clearInterval(timer);
  }, [isPaused, about.builderNotes.length]);

  const handleNoteSelect = (idx: number) => {
    setNoteIndex(idx);
    onSlotSelect?.();
  };

  return (
    <section id="about" className="scroll-mt-[84px] py-20 sm:py-24 bg-[#f7f4ef]">
      <div className="max-w-[1240px] mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-[44px] font-extrabold tracking-tight text-[#141320] leading-[1.12] mb-12">
          {about.heading}
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-12 lg:gap-16 items-center">
          {/* Left Framed Photo + Fixed-Height Rotating Notes */}
          <div className="flex flex-col items-center lg:items-start">
            <div className="relative w-full max-w-[350px] bg-white rounded-[26px] p-3.5 border border-[#141320]/10 shadow-[0_20px_44px_-14px_rgba(20,19,32,0.14)]">
              <div className="w-full aspect-square overflow-hidden rounded-[18px] bg-[#141320]">
                <img
                  src={media.aboutImageUrl}
                  alt={about.polaroidCaption}
                  width={512}
                  height={374}
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            {/* Auto-Rotating Notes (1 -> 2 -> 3 -> 4 -> 1) with Fixed Height */}
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="mt-5 w-full max-w-[350px] bg-white rounded-2xl p-4 border border-[#141320]/10 shadow-sm"
            >
              <div className="flex items-center justify-end gap-1.5 mb-2">
                {about.builderNotes.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleNoteSelect(idx)}
                    aria-label={`Read builder note ${idx + 1}`}
                    className={`w-6 h-6 rounded-full font-mono tabular-nums text-[11px] font-semibold transition-colors cursor-pointer ${
                      noteIndex === idx
                        ? 'bg-[#7c3aed] text-white shadow-sm'
                        : 'bg-[#f7f4ef] text-[#4b495f] border border-[#141320]/10 hover:border-[#7c3aed]/40'
                    }`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
              <div className="h-[72px] sm:h-[64px] flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={noteIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' }}
                    className="font-display text-sm font-semibold text-[#141320] leading-snug"
                  >
                    &ldquo;{about.builderNotes[noteIndex]}&rdquo;
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Right Bio Copy */}
          <div className="max-w-[680px]">
            <h3 className="font-display text-2xl sm:text-[32px] font-bold text-[#141320] mb-5">
              {about.subheading}
            </h3>

            <div className="space-y-4 text-[17px] leading-[1.72] text-[#4b495f]">
              {about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === about.paragraphs.length - 1 ? 'text-[#141320] font-medium' : ''
                  }
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
