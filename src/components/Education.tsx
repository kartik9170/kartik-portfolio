import { motion } from 'framer-motion';
import { GraduationCap, Award, Building2 } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { EDUCATION } from '../data/portfolioData';

export function Education() {
  return (
    <section id="education" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Foundation."
          description="Combining formal Computer Science studies with hands-on product building and real-world client delivery."
        />

        <div className="grid gap-5 md:grid-cols-2">
          {EDUCATION.map((edu, index) => {
            const Icon = index === 0 ? GraduationCap : Award;
            return (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="glass-panel glass-panel-hover flex items-start gap-5 rounded-3xl p-6 sm:p-7"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-indigo-200 bg-indigo-50 text-indigo-700">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-600">
                      {edu.type}
                    </span>
                    <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      {edu.status}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm text-slate-600">
                    <Building2 className="h-3.5 w-3.5 text-slate-400" />
                    {edu.institution}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
