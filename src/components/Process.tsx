import { motion } from 'framer-motion';
import {
  Compass,
  Map,
  Code2,
  Rocket,
  TrendingUp,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { PROCESS_STEPS, type ProcessStep } from '../data/portfolioData';

const stepIconMap: Record<ProcessStep['icon'], typeof Compass> = {
  compass: Compass,
  map: Map,
  code2: Code2,
  rocket: Rocket,
  trendingUp: TrendingUp,
};

export function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="My Development Process"
          title="From Idea to Production in Five Clear Steps."
          description="A structured, transparent workflow that keeps business goals, technical execution, and ongoing improvements tightly aligned."
          align="center"
        />

        <div className="relative">
          {/* Connecting line on desktop */}
          <div
            className="pointer-events-none absolute top-11 left-[10%] right-[10%] hidden h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent lg:block"
            aria-hidden="true"
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step, index) => {
              const Icon = stepIconMap[step.icon];
              return (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="glass-panel glass-panel-hover group relative flex flex-col items-start rounded-3xl p-6 lg:items-center lg:text-center"
                >
                  <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-400/25 bg-[#0a0e1a] text-blue-300 shadow-lg shadow-blue-500/10 transition-transform duration-300 group-hover:scale-110">
                    <Icon className="h-5 w-5" />
                    <span className="absolute -top-2 -right-2 rounded-md border border-white/15 bg-[#11172a] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-zinc-200">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

