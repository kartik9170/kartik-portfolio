import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  Github,
  Mail,
  MessageCircle,
  Code2,
  Database,
  Server,
  Globe,
  Terminal,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { PERSONAL } from '../data/portfolioData';

const container = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

const item = {
  hidden: { opacity: 1, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const stackLayers = [
  {
    icon: Globe,
    label: 'Frontend Layer',
    tech: 'React.js · Next.js · Responsive UI',
    accent: 'text-sky-400 bg-sky-500/10 border-sky-500/20',
  },
  {
    icon: Server,
    label: 'Backend & APIs',
    tech: 'Node.js · Express · REST APIs',
    accent: 'text-indigo-400 bg-indigo-500/10 border-indigo-500/20',
  },
  {
    icon: Database,
    label: 'Database Layer',
    tech: 'MongoDB · MySQL · Schema Design',
    accent: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  {
    icon: ShieldCheck,
    label: 'Auth & Deployment',
    tech: 'Access Control · VPS · CI/CD',
    accent: 'text-violet-400 bg-violet-500/10 border-violet-500/20',
  },
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Copy & CTAs */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="lg:col-span-7"
          >
            {/* Availability badge */}
            <motion.div variants={item} className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-300 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {PERSONAL.availability}
              </span>
            </motion.div>

            {/* Identity eyebrow */}
            <motion.p
              variants={item}
              className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-blue-300/90 sm:text-[13px]"
            >
              {PERSONAL.identity}
            </motion.p>

            {/* Main heading */}
            <motion.h1
              variants={item}
              className="font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-gradient-primary sm:text-5xl lg:text-[3.6rem] xl:text-[3.95rem]"
            >
              {PERSONAL.heroHeading}
            </motion.h1>

            {/* Subheading */}
            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              {PERSONAL.heroSubheading}
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-white/10 transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-100"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/[0.08]"
              >
                Let's Talk
              </a>
              <a
                href={PERSONAL.resumePdf}
                download="Kartik_Ghuge_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3.5 text-sm font-medium text-zinc-300 transition-colors hover:border-white/10 hover:bg-white/[0.04] hover:text-white"
              >
                <Download className="h-4 w-4 text-blue-400" />
                Download Resume
              </a>
            </motion.div>

            {/* Socials & Location */}
            <motion.div
              variants={item}
              className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-white/[0.08] pt-6"
            >
              <div className="flex items-center gap-2.5">
                <a
                  href={PERSONAL.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  aria-label="GitHub profile"
                  title="GitHub"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL.emailHref}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                  aria-label="Send email to Kartik Ghuge"
                  title="Email"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={PERSONAL.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition-all hover:border-emerald-400/40 hover:bg-emerald-500/10 hover:text-emerald-300"
                  aria-label="Chat on WhatsApp"
                  title="WhatsApp"
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>

              <div className="h-5 w-px bg-white/10 hidden sm:block" />

              <div className="inline-flex items-center gap-2 text-xs text-zinc-400 sm:text-sm">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span>{PERSONAL.location}</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right column: Developer-themed interactive architecture visual */}
          <motion.div
            initial={{ opacity: 1, scale: 0.98, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative lg:col-span-5"
          >
            {/* Outer ambient halo */}
            <div className="pointer-events-none absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-blue-500/20 via-indigo-500/10 to-violet-500/20 blur-3xl" />

            {/* Floating tech chips */}
            <div className="animate-float pointer-events-none absolute -top-5 -left-3 z-20 hidden items-center gap-2 rounded-xl border border-white/15 bg-[#0c101b]/90 px-3 py-2 text-xs font-medium text-sky-300 shadow-xl backdrop-blur-xl sm:flex">
              <Code2 className="h-3.5 w-3.5" />
              React.js
            </div>
            <div className="animate-float-delayed pointer-events-none absolute -right-4 top-[132px] z-20 hidden items-center gap-2 rounded-xl border border-white/15 bg-[#0c101b]/95 px-3 py-2 text-xs font-medium text-emerald-300 shadow-xl backdrop-blur-xl sm:flex">
              <Server className="h-3.5 w-3.5" />
              Node.js
            </div>
            <div className="animate-float-slow pointer-events-none absolute -bottom-4 left-8 z-20 hidden items-center gap-2 rounded-xl border border-white/15 bg-[#0c101b]/90 px-3 py-2 text-xs font-medium text-violet-300 shadow-xl backdrop-blur-xl sm:flex">
              <Terminal className="h-3.5 w-3.5" />
              Python · CI/CD
            </div>

            {/* Main glass console panel */}
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0a0d16]/85 p-5 shadow-2xl shadow-black/60 backdrop-blur-2xl sm:p-6">
              {/* Top chrome */}
              <div className="mb-5 flex items-center justify-between border-b border-white/[0.08] pb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-[11px] text-zinc-500">
                    product-lifecycle.ts
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/20 bg-blue-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-blue-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  END-TO-END
                </span>
              </div>

              {/* Code snippet preview */}
              <div className="mb-5 rounded-2xl border border-white/[0.06] bg-black/40 p-4 font-mono text-[12px] leading-relaxed">
                <div>
                  <span className="text-violet-400">const</span>{' '}
                  <span className="text-sky-300">developer</span>{' '}
                  <span className="text-zinc-500">=</span>{' '}
                  <span className="text-zinc-400">{'{'}</span>
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">name:</span>{' '}
                  <span className="text-emerald-300">'Kartik Ghuge'</span>
                  <span className="text-zinc-500">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">focus:</span>{' '}
                  <span className="text-emerald-300">'Real Business Products'</span>
                  <span className="text-zinc-500">,</span>
                </div>
                <div className="pl-4">
                  <span className="text-zinc-400">workflow:</span>{' '}
                  <span className="text-amber-300">
                    ['Scope', 'Build', 'Deploy', 'Improve']
                  </span>
                </div>
                <div>
                  <span className="text-zinc-400">{'}'}</span>
                  <span className="text-zinc-500">;</span>
                </div>
              </div>

              {/* Stacked full-stack architecture rows */}
              <div className="space-y-2.5">
                {stackLayers.map((layer) => {
                  const Icon = layer.icon;
                  return (
                    <div
                      key={layer.label}
                      className="group flex items-center gap-3.5 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3 transition-all duration-200 hover:border-white/15 hover:bg-white/[0.05]"
                    >
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${layer.accent}`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-medium text-zinc-100">
                          {layer.label}
                        </div>
                        <div className="truncate font-mono text-[11px] text-zinc-400">
                          {layer.tech}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
