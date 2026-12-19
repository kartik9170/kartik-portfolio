import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  Globe,
  Info,
  X,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

export function Projects() {
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [selected]);

  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Live Digital Products & Business Websites."
          description="Selected real-world platforms and business websites delivered for organizations and active operations. Click any project to inspect details or visit it live."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
          {PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.55,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="glass-panel glass-panel-hover group flex flex-col overflow-hidden rounded-3xl"
            >
              {/* Browser preview frame */}
              <div
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelected(project);
                  }
                }}
                className="relative cursor-pointer overflow-hidden border-b border-white/[0.08] bg-[#0a0c14]"
                aria-label={`View details for ${project.name}`}
              >
                {/* Mini browser bar */}
                <div className="flex items-center justify-between border-b border-white/[0.06] bg-[#0c101b] px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                  </div>
                  <div className="flex items-center gap-1.5 rounded-md border border-white/[0.06] bg-black/30 px-2.5 py-0.5 font-mono text-[10px] text-zinc-400">
                    <Globe className="h-2.5 w-2.5 text-zinc-500" />
                    {project.displayUrl}
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500">
                    {project.index}
                  </span>
                </div>

                {/* Screenshot viewport */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-950">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  {/* Subtle gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05060a]/80 via-transparent to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-80" />

                  {/* Hover pill */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#080a12]/85 px-4 py-2 text-xs font-semibold text-white shadow-xl backdrop-blur-md">
                      <Eye className="h-3.5 w-3.5 text-sky-400" />
                      Inspect Project
                    </span>
                  </div>

                  {/* Category badge */}
                  <div className="absolute top-3 left-3">
                    <span className="rounded-full border border-white/15 bg-[#05060a]/75 px-3 py-1 text-[11px] font-medium text-zinc-200 backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card body */}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-blue-300/90 sm:text-sm">
                      {project.tagline}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {project.description}
                </p>

                {/* Key features preview */}
                <ul className="mt-5 space-y-1.5">
                  {project.highlights.slice(0, 3).map((feat) => (
                    <li
                      key={feat}
                      className="flex items-center gap-2 text-xs text-zinc-300 sm:text-[13px]"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: project.accentFrom }}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-5">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-white transition-all hover:border-white/25 hover:bg-white/[0.08] sm:text-sm"
                  >
                    <Eye className="h-4 w-4 text-blue-400" />
                    View Details
                  </button>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-all hover:bg-zinc-200 sm:text-sm"
                  >
                    Live Website
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Detailed project modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            key="project-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-project-title"
          >
            <motion.div
              key="project-modal-content"
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-white/15 bg-[#0a0d16] shadow-2xl shadow-black/80"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="sticky top-4 float-right mr-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#0a0d16]/85 text-zinc-200 backdrop-blur-md transition-colors hover:bg-white/10 hover:text-white"
                aria-label="Close project details"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Preview image */}
              <div className="relative -mt-10 aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-zinc-950">
                <img
                  src={selected.image}
                  alt={selected.imageAlt}
                  className="h-full w-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d16] via-[#0a0d16]/25 to-transparent" />
              </div>

              {/* Modal body */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="rounded-full border border-blue-400/25 bg-blue-500/10 px-3 py-1 font-mono text-[11px] font-medium text-blue-300">
                    Project {selected.index}
                  </span>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300">
                    {selected.category}
                  </span>
                </div>

                <h3
                  id="modal-project-title"
                  className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {selected.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-sky-300 sm:text-base">
                  {selected.tagline}
                </p>

                <p className="mt-5 text-[15px] leading-relaxed text-zinc-300">
                  {selected.detailedOverview}
                </p>

                <div className="mt-6">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                    Key Highlights
                  </h4>
                  <ul className="grid gap-2.5 sm:grid-cols-2">
                    {selected.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6">
                  <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                    Technologies &amp; Focus
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selected.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {selected.note && (
                  <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-400/20 bg-amber-500/[0.07] p-3.5 text-xs leading-relaxed text-amber-200/90">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>{selected.note}</span>
                  </div>
                )}

                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
                  <span className="font-mono text-xs text-zinc-400">
                    {selected.displayUrl}
                  </span>
                  <a
                    href={selected.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200"
                  >
                    Visit Live Website
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

