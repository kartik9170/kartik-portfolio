import { motion } from 'framer-motion';
import {
  Layers,
  Briefcase,
  Lightbulb,
  MessageSquare,
  Kanban,
  Package,
  RefreshCw,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { ABOUT_QUALITIES } from '../data/portfolioData';

const qualityIcons = [
  Layers,
  Briefcase,
  Lightbulb,
  MessageSquare,
  Kanban,
  Package,
  RefreshCw,
];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="About Me"
              title="More Than Just a Developer."
            />
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 text-[15px] leading-relaxed text-zinc-400 sm:text-base"
            >
              <p>
                I'm a Computer Science student and developer who believes technology should
                solve real problems.
              </p>
              <p>
                My journey involves building applications, working with businesses,
                understanding client requirements, and turning ideas into working products.
              </p>
              <p>
                I don't just focus on writing code. I understand the complete development
                process, from planning and architecture to development, deployment, and
                ongoing improvements.
              </p>
              <p className="text-zinc-200 font-medium">
                I enjoy working independently, taking responsibility, communicating with
                clients, and delivering solutions that create real value.
              </p>
            </motion.div>

            {/* Focused lifecycle strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 rounded-2xl border border-white/10 bg-white/[0.025] p-5 backdrop-blur-xl"
            >
              <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-500">
                Core Focus
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  'React.js',
                  'JavaScript',
                  'Node.js',
                  'MongoDB',
                  'Python',
                  'REST APIs',
                  'CRM Platforms',
                  'VPS & CI/CD',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right qualities grid */}
          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {ABOUT_QUALITIES.map((quality, index) => {
                const Icon = qualityIcons[index] ?? Layers;
                const isLastOdd = index === ABOUT_QUALITIES.length - 1;
                return (
                  <motion.div
                    key={quality.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`glass-panel glass-panel-hover group rounded-2xl p-5 sm:p-6 ${
                      isLastOdd ? 'sm:col-span-2' : ''
                    }`}
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-300 transition-transform duration-300 group-hover:scale-105 group-hover:text-sky-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {quality.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {quality.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

