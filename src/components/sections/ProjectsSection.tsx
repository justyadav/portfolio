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

export function ProjectsSection() {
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
    <section id="projects" className="py-20 sm:py-28 bg-[#fff5ec] editorial-dot-grid relative overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-5 sm:px-8">
        {/* Eyebrow with hairline rule */}
        <div className="flex items-center gap-4 mb-4">
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#e0774f] font-semibold">
            Selected Work
          </span>
          <div className="h-px flex-1 bg-[#1d232a]/12" />
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#1d232a]">
              Projects &amp; Ventures.
            </h2>
            <p className="text-[#3b4252] text-base sm:text-lg mt-2 max-w-2xl">
              Production systems spanning Discord automation, containerized hosting, Android
              safety, and Windows study focus software.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-auto">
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

        {/* Auto-Sliding Project Showcase */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={slideIndex}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
            >
              {visibleProjects.map((project, idx) => {
                const Icon = PROJECT_ICONS[project.id];
                const isDark = Boolean(project.bannerDark);

                return (
                  <article
                    key={project.id}
                    className={`group bg-white rounded-[28px] border border-[#1d232a]/12 shadow-[0_14px_34px_-16px_rgba(11,24,52,0.14)] hover:shadow-[0_22px_44px_-16px_rgba(11,24,52,0.22)] transition-all duration-300 overflow-hidden flex flex-col ${
                      idx === 1 ? 'hidden md:flex' : 'flex'
                    }`}
                  >
                    {/* Illustrated / Full-Frame Logo Banner */}
                    <div
                      className="relative p-6 sm:p-7 min-h-[190px] flex flex-col justify-between overflow-hidden"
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
                          className="pointer-events-none absolute inset-0 opacity-25"
                          style={{
                            backgroundImage: isDark
                              ? 'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)'
                              : 'radial-gradient(rgba(29,35,42,0.25) 1px, transparent 1px)',
                            backgroundSize: '16px 16px',
                          }}
                        />
                      )}

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[11px] font-semibold px-3 py-1 rounded-full ${
                            isDark
                              ? 'bg-white/15 text-white border border-white/20 backdrop-blur-sm'
                              : 'bg-white/85 text-[#1d232a] border border-[#1d232a]/10'
                          }`}
                        >
                          PROJECT · {project.number}
                        </span>

                        <span
                          className={`font-mono text-[11px] font-semibold px-3 py-1 rounded-full ${
                            project.year === 'Developing'
                              ? 'bg-emerald-600 text-white'
                              : isDark
                                ? 'bg-[#e0774f] text-white'
                                : 'bg-[#1d232a] text-white'
                          }`}
                        >
                          {project.year}
                        </span>
                      </div>

                      {!project.logoUrl && (
                        <div className="relative z-10 flex items-end justify-between mt-6 gap-4">
                          <span
                            className={`font-mono text-xs uppercase tracking-wider font-semibold ${
                              isDark ? 'text-white/80' : 'text-[#1d232a]/75'
                            }`}
                          >
                            {project.category}
                          </span>

                          <div
                            className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3 ${
                              isDark
                                ? 'bg-[#141539] border-white/25 text-white shadow-lg'
                                : 'bg-white border-[#1d232a] text-[#1d232a] shadow-[3px_3px_0_#1d232a]'
                            }`}
                          >
                            <Icon
                              className="w-7 h-7"
                              style={{ color: isDark ? '#ffc629' : project.accentColor }}
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card Body */}
                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <h3 className="text-2xl font-extrabold text-[#1d232a] tracking-tight">
                              {project.name}
                            </h3>
                            <p className="text-xs font-medium text-[#3b4252] mt-0.5">
                              {project.tagline}
                            </p>
                          </div>

                          {/* Signature Orange Metric Callout */}
                          <div className="text-right shrink-0">
                            <p className="font-display text-2xl sm:text-3xl font-extrabold text-[#e0774f] leading-none">
                              {project.metricValue}
                            </p>
                            <p className="font-mono text-[10px] text-[#3b4252] mt-1">
                              {project.metricLabel}
                            </p>
                          </div>
                        </div>

                        <p className="text-sm sm:text-[15px] text-[#3b4252] leading-relaxed mb-5">
                          {project.description}
                        </p>

                        {/* Tech Stack Pills */}
                        <div className="flex flex-wrap gap-1.5 mb-6">
                          {project.stack.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-full bg-[#fff5ec] border border-[#1d232a]/10 font-mono text-[11px] text-[#3b4252]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Card Footer Actions */}
                      <div className="pt-4 border-t border-[#1d232a]/8 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1d232a] hover:text-[#e0774f] transition-colors cursor-pointer"
                        >
                          Read highlights
                          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                        </button>

                        {project.websiteUrl ? (
                          <a
                            href={project.websiteUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1d232a] hover:bg-[#e0774f] text-white text-xs font-semibold transition-colors"
                          >
                            {project.websiteLabel || 'Visit'}
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <span className="font-mono text-[11px] text-[#3b4252]/70">
                            {project.year === 'Developing' ? 'In Active Development' : 'Desktop Build'}
                          </span>
                        )}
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

      {/* Case Study Detail Modal */}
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
              aria-labelledby="project-modal-title"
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
                    id="project-modal-title"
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
