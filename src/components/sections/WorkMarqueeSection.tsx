import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Server,
  ShieldAlert,
  X,
} from 'lucide-react';
import { portfolioConfig, type ProjectConfig } from '../../config/portfolio';

const WORK_ICONS: Record<ProjectConfig['id'], typeof Bot> = {
  'ender-bot': Bot,
  arixbyte: Server,
  aegra: ShieldAlert,
};

export function WorkMarqueeSection() {
  const { projects } = portfolioConfig;
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectConfig | null>(null);

  // Auto-rotate at fixed time with smooth animations
  useEffect(() => {
    if (isPaused || selectedProject) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % projects.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [isPaused, selectedProject, projects.length]);

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % projects.length);
  };

  const visibleProjects = [
    projects[slideIndex],
    projects[(slideIndex + 1) % projects.length],
    projects[(slideIndex + 2) % projects.length],
  ];

  return (
    <section id="work" className="scroll-mt-[84px] py-20 sm:py-28 bg-[#f7f4ef] overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-6 mb-10 flex items-center justify-between gap-4">
        <h2 className="text-[34px] sm:text-[42px] font-extrabold tracking-[-0.02em] text-[#141320]">
          Work
        </h2>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous work project"
            className="w-10 h-10 rounded-full bg-white border border-[#141320]/12 shadow-sm flex items-center justify-center text-[#141320] hover:bg-[#7c3aed] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next work project"
            className="w-10 h-10 rounded-full bg-white border border-[#141320]/12 shadow-sm flex items-center justify-center text-[#141320] hover:bg-[#7c3aed] hover:text-white transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Auto-Rotating Animated Work Carousel (stable height, no unmount collapse) */}
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="max-w-[1240px] mx-auto px-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 min-h-[405px]">
          {visibleProjects.map((project, idx) => {
            const Icon = WORK_ICONS[project.id];

            return (
              <motion.article
                key={`${project.id}-${slideIndex}`}
                initial={{ opacity: 0.75 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                onClick={() => setSelectedProject(project)}
                className={`group cursor-pointer ${
                  idx === 1 ? 'hidden md:block' : idx === 2 ? 'hidden lg:block' : 'block'
                }`}
              >
                {/* 290px Tall Illustrated Tile */}
                <div
                  className="relative h-[270px] sm:h-[290px] rounded-[20px] p-6 flex items-center justify-center overflow-hidden shadow-[0_14px_32px_rgba(11,24,52,0.1)] transition-transform duration-300 group-hover:-translate-y-1"
                  style={{ backgroundColor: project.bannerBg }}
                >
                  {project.logoUrl ? (
                    <img
                      src={project.logoUrl}
                      alt={project.name}
                      width={project.id === 'ender-bot' ? 2000 : 1024}
                      height={project.id === 'ender-bot' ? 707 : 1024}
                      decoding="async"
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                        project.id === 'ender-bot'
                          ? 'object-cover'
                          : 'object-contain p-4'
                      }`}
                    />
                  ) : (
                    <div className="relative z-10 w-24 h-24 rounded-3xl bg-white border-2 border-[#141320] shadow-[5px_5px_0_#141320] flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <Icon className="w-11 h-11" style={{ color: project.accentColor }} />
                    </div>
                  )}

                  {/* Top-right Year / Status Pill */}
                  <span
                    className={`absolute top-4 right-4 font-mono tabular-nums text-[11px] font-bold px-3 py-1 rounded-full ${
                      project.year === 'Developing'
                        ? 'bg-emerald-600 text-white'
                        : project.bannerDark
                          ? 'bg-[#7c3aed] text-white'
                          : 'bg-white/90 text-[#141320]'
                    }`}
                  >
                    {project.year}
                  </span>

                  {/* Bottom-Right Circular White Arrow Badge */}
                  <span className="absolute bottom-4 right-4 w-9 h-9 rounded-full bg-white text-[#141320] flex items-center justify-center shadow-md transition-transform group-hover:scale-110">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

                {/* Card Copy */}
                <div className="pt-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-[22px] font-bold text-[#141320]">
                      {project.name}
                    </h3>
                    <span className="font-mono tabular-nums text-xs font-bold text-[#7c3aed]">
                      {project.metricValue} {project.metricLabel}
                    </span>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[#4b495f] mt-1.5 line-clamp-2 min-h-[48px]">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Slide Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {projects.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSlideIndex(idx)}
              aria-label={`Show project ${p.name}`}
              className={`h-2.5 rounded-full transition-all cursor-pointer ${
                slideIndex === idx ? 'w-8 bg-[#7c3aed]' : 'w-2.5 bg-[#141320]/20 hover:bg-[#141320]/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-[#0e1116]/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="work-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl bg-white rounded-[28px] border border-[#1d232a]/15 shadow-2xl overflow-hidden"
            >
              <div
                className="p-6 flex items-center justify-between"
                style={{ backgroundColor: selectedProject.bannerBg }}
              >
                <div>
                  <span
                    className={`font-mono text-[11px] uppercase tracking-wider font-semibold ${
                      selectedProject.bannerDark ? 'text-white/80' : 'text-[#1d232a]/70'
                    }`}
                  >
                    PROJECT · {selectedProject.number} · {selectedProject.year}
                  </span>
                  <h3
                    id="work-modal-title"
                    className={`text-2xl font-extrabold mt-1 ${
                      selectedProject.bannerDark ? 'text-white' : 'text-[#1d232a]'
                    }`}
                  >
                    {selectedProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="w-9 h-9 rounded-full bg-white text-[#1d232a] flex items-center justify-center shadow-md hover:bg-[#fff5ec] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 sm:p-7">
                <p className="text-sm font-semibold text-[#e0774f] mb-2">
                  {selectedProject.tagline}
                </p>
                <p className="text-[#3b4252] text-sm sm:text-base leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <h4 className="font-mono text-xs uppercase tracking-wider text-[#1d232a] font-bold mb-3">
                  Key Highlights
                </h4>
                <ul className="space-y-2.5 mb-6">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#3b4252]">
                      <CheckCircle2 className="w-4 h-4 text-[#e0774f] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#1d232a]/10">
                  <div className="flex flex-wrap gap-1.5">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-[#fff5ec] font-mono text-[11px] text-[#1d232a]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {selectedProject.websiteUrl && (
                    <a
                      href={selectedProject.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#e0774f] hover:bg-[#d46239] text-white text-xs font-bold transition-colors"
                    >
                      {selectedProject.websiteLabel || 'Open Project'}
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
