import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { portfolioConfig } from '../../config/portfolio';

interface ExperienceSectionProps {
  onSelect?: () => void;
}

export function ExperienceSection({ onSelect }: ExperienceSectionProps) {
  const [reachedCount, setReachedCount] = useState(1);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const total = portfolioConfig.achievements.length;

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const count = Math.max(1, Math.min(total, Math.ceil(latest * total + 0.15)));
    setReachedCount(count);
  });

  const handleSelect = (idx: number) => {
    setSelectedIndex(idx);
    onSelect?.();
  };

  return (
    <section id="journey" className="scroll-mt-[84px] py-20 sm:py-28 bg-[#f7f4ef] relative">
      <div className="max-w-[1040px] mx-auto px-6">
        <h2 className="font-display text-3xl sm:text-[44px] font-extrabold tracking-tight text-[#141320] leading-[1.12] mb-12">
          A Journey of Curiosity
        </h2>

        {/* Vertical Timeline with Scroll-Progress Rail */}
        <div ref={timelineRef} className="relative space-y-8">
          {/* Background Dashed Rail */}
          <div
            className="hidden sm:block absolute left-[118px] top-4 bottom-4 w-[3px]"
            style={{
              backgroundImage:
                'repeating-linear-gradient(to bottom, rgba(20,19,32,0.14) 0 6px, transparent 6px 12px)',
            }}
            aria-hidden="true"
          />

          {/* Scroll-Linked Violet-Amber Rail Fill */}
          <motion.div
            style={{ scaleY: railScaleY, originY: 0 }}
            className="hidden sm:block absolute left-[118px] top-4 bottom-4 w-[3px] bg-gradient-to-b from-[#7c3aed] to-[#f59e0b] rounded-full"
            aria-hidden="true"
          />

          {portfolioConfig.achievements.map((item, idx) => {
            const isReached = idx < reachedCount || selectedIndex === idx;

            return (
              <div
                key={item.id}
                className="grid grid-cols-1 sm:grid-cols-[140px_minmax(0,1fr)] gap-3 sm:gap-7 items-start relative"
              >
                {/* Left Period + Colored Node Dot */}
                <div className="flex items-center sm:justify-end gap-3 pt-1 sm:pt-6 pr-2 relative">
                  <span
                    className={`font-mono tabular-nums text-[13px] font-semibold transition-colors ${
                      isReached ? 'text-[#7c3aed]' : 'text-[#4b495f]'
                    }`}
                  >
                    {item.period}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleSelect(idx)}
                    aria-label={`Select milestone: ${item.title}`}
                    className={`w-4 h-4 rounded-full border-[3px] transition-colors duration-300 cursor-pointer shrink-0 sm:mr-[13px] relative z-10 ${
                      isReached
                        ? 'bg-[#7c3aed] border-[#7c3aed] shadow-[0_0_0_6px_rgba(124,58,237,0.2)]'
                        : 'bg-white border-[#141320]/25 hover:border-[#7c3aed]'
                    }`}
                  />
                </div>

                {/* Frosted White Story Card */}
                <div
                  onClick={() => handleSelect(idx)}
                  className={`bg-white rounded-[22px] p-6 sm:p-7 border transition-colors duration-300 cursor-pointer ${
                    selectedIndex === idx
                      ? 'border-[#7c3aed]/50 shadow-[0_18px_40px_rgba(124,58,237,0.14)]'
                      : 'border-[#141320]/8 shadow-[0_14px_36px_rgba(20,19,32,0.05)] hover:border-[#7c3aed]/30'
                  }`}
                >
                  <h3 className="font-display text-[20px] sm:text-[23px] font-bold text-[#141320] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[15.5px] leading-[1.72] text-[#4b495f]">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
