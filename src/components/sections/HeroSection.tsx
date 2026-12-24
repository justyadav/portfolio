import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { portfolioConfig, type NavItem } from '../../config/portfolio';

interface HeroSectionProps {
  reducedMotion: boolean;
  onNavigate: (id: NavItem['id']) => void;
}

export function HeroSection({ reducedMotion, onNavigate }: HeroSectionProps) {
  const { brand, media, marqueeTools } = portfolioConfig;

  return (
    <>
      <section
        id="home"
        className="relative hero-sky-gradient -mt-[74px] pt-[74px] overflow-hidden"
      >
        {/* Subtle Architectural Grid */}
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(rgba(124, 58, 237, 0.14) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />

        {/* Main Hero Grid */}
        <div className="relative z-10 max-w-[1240px] mx-auto px-6 py-10 lg:py-16 pb-20 lg:pb-24 grid grid-cols-1 lg:grid-cols-[590px_1fr] gap-10 items-center min-h-[calc(100vh-74px)]">
          {/* Left Editorial Column */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex flex-col items-start"
          >
            <h1 className="text-4xl sm:text-[48px] font-extrabold tracking-[-0.025em] text-[#141320] leading-[1.12]">
              {brand.headline}
            </h1>

            <p className="text-lg sm:text-[19px] text-[#4b495f] leading-[1.65] mt-5 max-w-[540px]">
              CTO at{' '}
              <a
                href="https://arixbyte.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#141320] underline decoration-[#7c3aed] decoration-2 underline-offset-4 hover:text-[#7c3aed] transition-colors"
              >
                ArixByte
              </a>
              . Building backend systems, Discord automation, cloud hosting infrastructure, and
              desktop &amp; mobile apps.
            </p>

            <div className="flex flex-wrap items-center gap-3 mt-7">
              <button
                type="button"
                onClick={() => onNavigate('work')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white font-semibold text-sm sm:text-base shadow-[0_12px_28px_-8px_rgba(124,58,237,0.45)] transition-colors cursor-pointer"
              >
                Explore work
                <ArrowDown className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-white/85 hover:bg-white border border-[#141320]/12 text-[#141320] font-semibold text-sm sm:text-base shadow-sm transition-colors cursor-pointer"
              >
                About
                <ArrowUpRight className="w-4 h-4 text-[#7c3aed]" />
              </button>
            </div>
          </motion.div>

          {/* Right Framed Hero Image */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut', delay: 0.06 }}
            className="relative flex items-center justify-center"
          >
            <div className="w-full max-w-[560px] aspect-[16/11] rounded-[28px] p-2.5 bg-white/85 backdrop-blur-md border border-[#141320]/10 shadow-[0_24px_48px_rgba(20,19,32,0.14)]">
              <img
                src={media.heroImageUrl}
                alt={brand.displayName}
                width={1024}
                height={432}
                loading="eager"
                decoding="async"
                className="w-full h-full object-cover rounded-[20px]"
              />
            </div>
          </motion.div>
        </div>

        {/* Clean Curved Wave Transition */}
        <div className="relative w-full h-14 sm:h-20 pointer-events-none" aria-hidden="true">
          <svg
            viewBox="0 0 1440 100"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-full"
          >
            <path
              d="M0,45 C320,95 680,10 1080,60 C1240,80 1360,55 1440,38 L1440,100 L0,100 Z"
              fill="#f7f4ef"
            />
          </svg>
        </div>
      </section>

      {/* Clean Tools Marquee */}
      <section className="bg-[#f7f4ef] pt-2 pb-10 px-6">
        <div className="max-w-[1240px] mx-auto marquee-mask overflow-hidden">
          <div className="animate-marquee-rtl items-center py-2">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-14 pr-14 shrink-0">
                {[...marqueeTools, ...marqueeTools].map((tool, i) => (
                  <span
                    key={`${dup}-${tool}-${i}`}
                    className="inline-flex items-center gap-2.5 font-display text-[19px] font-semibold text-[#4b495f]/75 hover:text-[#7c3aed] transition-colors shrink-0 cursor-default"
                  >
                    <span className="w-2 h-2 rounded-full bg-[#7c3aed]/60" />
                    {tool}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
