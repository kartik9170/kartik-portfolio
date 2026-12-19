import { motion } from 'framer-motion';
import { ArrowUpRight, Briefcase, CheckCircle2, Clock } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { EXPERIENCES } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Professional Experience"
          title="Real-World Delivery & Client Experience."
          description="Hands-on experience developing business-focused web applications and coordinating directly with clients on requirements and technical solutions."
        />

        <div className="relative">
          {/* Timeline vertical spine */}
          <div
            className="absolute top-0 bottom-0 left-5 hidden w-px bg-gradient-to-b from-blue-500/60 via-indigo-400/35 to-transparent md:block lg:left-7"
            aria-hidden="true"
          />

          <div className="space-y-8 lg:space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative md:pl-16 lg:pl-20"
              >
                {/* Numbered timeline node */}
                <div className="absolute left-0 top-7 hidden h-10 w-10 items-center justify-center rounded-xl border border-blue-200 bg-white font-mono text-xs font-bold text-blue-700 shadow-md shadow-blue-900/[0.06] md:flex lg:h-14 lg:w-14 lg:rounded-2xl lg:text-sm">
                  {exp.index}
                </div>

                <div className="glass-panel glass-panel-hover overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-9">
                  {/* Top row */}
                  <div className="flex flex-col gap-4 border-b border-slate-100 pb-6 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="mb-2 flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-semibold text-slate-600 md:hidden">
                          Experience {exp.index}
                        </span>
                        {exp.duration && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
                            <Clock className="h-3.5 w-3.5" />
                            {exp.duration}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-[1.75rem]">
                        {exp.company}
                      </h3>
                      <p className="mt-1 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 sm:text-base">
                        <Briefcase className="h-4 w-4 text-blue-600" />
                        {exp.position}
                      </p>
                    </div>

                    <a
                      href={exp.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-700 transition-all hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 sm:text-sm"
                    >
                      {exp.websiteLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  {/* Description */}
                  <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-slate-700 sm:text-base">
                    {exp.summary}
                  </p>

                  {/* Responsibilities */}
                  <div className="mt-6">
                    <h4 className="mb-3.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Key Responsibilities
                    </h4>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {exp.responsibilities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tags */}
                  <div className="mt-7 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
