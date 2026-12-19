import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Layout,
  Server,
  Database,
  Code2,
  Wrench,
  Sparkles,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolioData';

const iconMap: Record<SkillCategory['icon'], typeof Layout> = {
  layout: Layout,
  server: Server,
  database: Database,
  code: Code2,
  wrench: Wrench,
};

const accentMap: Record<SkillCategory['icon'], string> = {
  layout: 'from-sky-50 to-blue-50 text-blue-700 border-blue-200/80',
  server: 'from-indigo-50 to-violet-50 text-indigo-700 border-indigo-200/80',
  database: 'from-emerald-50 to-teal-50 text-emerald-700 border-emerald-200/80',
  code: 'from-amber-50 to-orange-50 text-amber-700 border-amber-200/80',
  wrench: 'from-violet-50 to-fuchsia-50 text-violet-700 border-violet-200/80',
};

export function Skills() {
  const [activeTab, setActiveTab] = useState<string>('all');

  const visibleCategories =
    activeTab === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeTab);

  return (
    <section id="skills" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Modern Engineering Stack."
          description="Practical technologies and workflows I use daily to architect, build, deploy, and maintain reliable web applications."
        />

        {/* Interactive filter bar */}
        <div className="mb-10 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('all')}
            className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === 'all'
                ? 'text-blue-700'
                : 'border border-slate-200 bg-white text-slate-600 shadow-sm hover:border-slate-300 hover:text-slate-900'
            }`}
          >
            {activeTab === 'all' && (
              <motion.span
                layoutId="skill-filter-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                className="absolute inset-0 -z-10 rounded-xl border border-blue-200 bg-blue-50 shadow-sm"
              />
            )}
            All Stack
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isActive = activeTab === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setActiveTab(category.id)}
                className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  isActive
                    ? 'text-blue-700'
                    : 'border border-slate-200 bg-white text-slate-600 shadow-sm hover:border-slate-300 hover:text-slate-900'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skill-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-xl border border-blue-200 bg-blue-50 shadow-sm"
                  />
                )}
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Categories grid */}
        <motion.div
          layout
          className={`grid gap-5 ${
            activeTab === 'all' ? 'md:grid-cols-2 lg:grid-cols-3' : 'max-w-4xl grid-cols-1'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category) => {
              const Icon = iconMap[category.icon];
              const accent = accentMap[category.icon];
              const spanWide = activeTab === 'all' && category.id === 'tools';

              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`glass-panel glass-panel-hover rounded-3xl p-6 ${
                    spanWide ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="mb-5 flex items-center gap-3.5">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-slate-900">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-500">{category.subtitle}</p>
                    </div>
                  </div>

                  <div
                    className={`grid gap-2.5 ${
                      spanWide || activeTab !== 'all' ? 'sm:grid-cols-2' : 'grid-cols-1'
                    }`}
                  >
                    {category.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="group/item flex items-start gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 transition-colors hover:border-blue-200 hover:bg-blue-50/40"
                      >
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600 transition-colors group-hover/item:text-indigo-600" />
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-slate-900">
                            {skill.name}
                          </div>
                          <div className="mt-0.5 text-xs text-slate-600">
                            {skill.detail}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
