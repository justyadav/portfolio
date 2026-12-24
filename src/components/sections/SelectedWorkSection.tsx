import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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

const PROJECT_ICONS: Record<ProjectConfig['id'], typeof Bot> = {
  'ender-bot': Bot,
  arixbyte: Server,
  aegra: ShieldAlert,
};

export function SelectedWorkSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectConfig | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const projects = portfolioConfig.projects;

  useEffect(() => {
    if (isPaused || selectedProject) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % projects.length);
    }, 4500);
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
  ];

  return (
    <section className="monitor-dot-bg py-20 sm:py-28 relative overflow-hidden border-y border-[#1d232a]/6">
      {/* Decorative Dashed Connecting Weave Curve Behind Cards */}
      <svg
        viewBox="0 0 1440 260"
        preserveAspectRatio="none"
        className="pointer-events-none absolute top-1/2 -translate-y-1/2 left-0 w-full h-64 opacity-80"
        aria-hidden="true"
      >
        <path
          d="M-40,140 C240,20 480,240 760,120 C1020,10 1240,210 1480,100"
          fill="none"
          stroke="rgba(43, 50, 54, 0.16)"
          strokeWidth="2"
          strokeDasharray="2 7"
        />
        <circle cx="340" cy="112" r="6" fill="#e0774f" />
        <circle cx="960" cy="108" r="6" fill="#e0774f" />
      </svg>

      <div className="relative z-10 max-w-[1240px] mx-auto px-6">
        {/* Header Row matching Selected Work */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-[32px] sm:text-[44px] font-bold tracking-[-0.02em] text-[#1d232a] leading-tight">
              Selected work
            </h2>
            <p className="text-[#3b4252] text-base mt-1">
              Four projects &amp; ventures.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous project"
              className="w-10 h-10 rounded-full bg-white border border-[#1d232a]/12 shadow-sm flex items-center justify-center text-[#1d232a] hover:bg-[#1d232a] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next project"
              className="w-10 h-10 rounded-full bg-white border border-[#1d232a]/12 shadow-sm flex items-center justify-center text-[#1d232a] hover:bg-[#1d232a] hover:text-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Auto-Sliding Cards */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIndex}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="grid grid-cols-1 md:grid-cols-2 gap-7"
            >
              {visibleProjects.map((project, idx) => {
                const Icon = PROJECT_ICONS[project.id];
                const isDark = Boolean(project.bannerDark);

                return (
                  <article
                    key={project.id}
                    className={`group bg-white rounded-[26px] p-5 pb-6 border border-[#1d232a]/8 shadow-[0_18px_40px_rgba(11,24,52,0.08)] hover:shadow-[0_24px_48px_rgba(11,24,52,0.14)] transition-all flex flex-col justify-between min-h-[455px] ${
                      idx === 1 ? 'hidden md:flex' : 'flex'
                    }`}
                  >
                    <div>
                      {/* 210px Colored Banner (Full-Frame Logo for ArixByte) */}
                      <div
                        className="relative h-[210px] rounded-[18px] p-4 flex flex-col justify-between overflow-hidden mb-5"
                        style={{ backgroundColor: project.bannerBg }}
                      >
                        {project.logoUrl ? (
                          <img
                            src={project.logoUrl}
                            alt={project.name}
                            className="absolute inset-0 w-full h-full object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div
                            className="pointer-events-none absolute inset-0 opacity-20"
                            style={{
                              backgroundImage:
                                'radial-gradient(rgba(29,35,42,0.3) 1px, transparent 1px)',
                              backgroundSize: '14px 14px',
                            }}
                          />
                        )}

                        {/* Top-right Year / Status Pill */}
                        <div className="relative z-10 flex justify-end">
                          <span
                            className={`font-mono text-[11px] font-bold px-3 py-1 rounded-full ${
                              project.year === 'Developing'
                                ? 'bg-emerald-600 text-white'
                                : isDark
                                  ? 'bg-[#e0774f] text-white'
                                  : 'bg-white/90 text-[#1d232a]'
                            }`}
                          >
                            {project.year}
                          </span>
                        </div>

                        {/* Center Icon if no full-frame logo */}
                        {!project.logoUrl && (
                          <div className="relative z-10 flex items-end justify-between mt-auto">
                            <span className="px-3 py-1 rounded-full bg-white/90 font-mono text-[11px] font-semibold text-[#1d232a]">
                              {project.category}
                            </span>
                            <div className="w-14 h-14 rounded-2xl bg-white border-2 border-[#1d232a] shadow-[3px_3px_0_#1d232a] flex items-center justify-center">
                              <Icon className="w-7 h-7" style={{ color: project.accentColor }} />
                            </div>
                          </div>
                        )}
                      </div>

                      <h3 className="text-[23px] font-bold text-[#1d232a] tracking-tight">
                        {project.name}
                      </h3>
                      <p className="text-[15px] text-[#3b4252] leading-relaxed mt-1.5">
                        {project.description}
                      </p>
                    </div>

                    {/* Divider + Large Orange Stat + Read Case Circle */}
                    <div className="mt-5 pt-4 border-t border-[#1d232a]/8 flex items-center justify-between gap-4">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-display text-[36px] font-extrabold text-[#e0774f] leading-none">
                          {project.metricValue}
                        </span>
                        <span className="font-mono text-xs text-[#3b4252]">
                          {project.metricLabel}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1d232a] hover:text-[#e0774f] transition-colors cursor-pointer"
                        >
                          Read highlights
                          <span className="w-7 h-7 rounded-full bg-[#e0774f] text-white inline-flex items-center justify-center">
                            <ArrowRight className="w-3.5 h-3.5" />
                          </span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </motion.div>
          </AnimatePresence>

          {/* Slide Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {projects.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                aria-label={`Show project ${p.name}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  slideIndex === idx ? 'w-8 bg-[#e0774f]' : 'w-2.5 bg-[#1d232a]/20 hover:bg-[#1d232a]/40'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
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
              aria-labelledby="selected-work-modal-title"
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
                    id="selected-work-modal-title"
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
