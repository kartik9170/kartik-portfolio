import { motion } from 'framer-motion';
import {
  Layers,
  Globe,
  Briefcase,
  LayoutDashboard,
  ShieldCheck,
  Webhook,
  Database,
  Cloud,
  Puzzle,
  Sparkles,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { SERVICES, type ServiceItem } from '../data/portfolioData';

const serviceIconMap: Record<ServiceItem['icon'], typeof Layers> = {
  layers: Layers,
  globe: Globe,
  briefcase: Briefcase,
  layoutDashboard: LayoutDashboard,
  shieldCheck: ShieldCheck,
  webhook: Webhook,
  database: Database,
  cloud: Cloud,
  puzzle: Puzzle,
  sparkles: Sparkles,
};

export function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="What I Can Build"
          title="Turning Ideas Into Working Products."
          description="Practical software engineering and digital delivery tailored for startups, growing businesses, and teams that need reliable execution."
          align="center"
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {SERVICES.map((service, index) => {
            const Icon = serviceIconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 5) * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel glass-panel-hover group flex flex-col rounded-2xl p-5"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-200/80 bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50 text-blue-700 transition-all duration-300 group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white group-hover:from-blue-600 group-hover:to-indigo-600">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-[15px] font-bold leading-snug text-slate-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
