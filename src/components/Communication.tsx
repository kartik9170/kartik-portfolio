import { motion } from 'framer-motion';
import {
  MessageSquare,
  Users,
  ClipboardList,
  Briefcase,
  Lightbulb,
  Cpu,
  GitMerge,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { COMMUNICATION_PILLARS } from '../data/portfolioData';

const pillarIcons = [
  MessageSquare,
  Users,
  ClipboardList,
  Briefcase,
  Lightbulb,
  Cpu,
  GitMerge,
];

export function Communication() {
  return (
    <section id="communication" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-gradient-to-br from-blue-50/90 via-white to-indigo-50/80 p-6 shadow-xl shadow-slate-900/[0.04] sm:p-10 lg:p-12">
          {/* Decorative soft ambient washes */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-400/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <SectionHeader
                eyebrow="Communication & Client Handling"
                title="Good Technology Starts With Good Communication."
              />
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.5, delay: 0.08 }}
                className="text-[15px] leading-relaxed text-slate-700 sm:text-base"
              >
                I believe successful projects require more than technical knowledge. I can
                communicate with clients, understand their expectations, discuss
                requirements, suggest technical approaches, and coordinate project
                development.
              </motion.p>
            </div>

            <div className="lg:col-span-7">
              <div className="grid gap-3.5 sm:grid-cols-2">
                {COMMUNICATION_PILLARS.map((pillar, index) => {
                  const Icon = pillarIcons[index] ?? MessageSquare;
                  const isLast = index === COMMUNICATION_PILLARS.length - 1;
                  return (
                    <motion.div
                      key={pillar.title}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.12 }}
                      transition={{ duration: 0.45, delay: index * 0.05 }}
                      className={`flex items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-white/90 p-4 shadow-sm backdrop-blur-md transition-all hover:border-blue-200 hover:shadow-md ${
                        isLast ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200 bg-blue-50 text-blue-700">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-900">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600">
                          {pillar.description}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
