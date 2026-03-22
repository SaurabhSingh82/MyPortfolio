import React, { startTransition, useDeferredValue, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { SectionHeader } from './SectionHeader';
import { SkillBadge } from './SkillBadge';
import { skillsData } from '../data';

export function Skills() {
  const filters = ['All', 'Languages', 'Web Development', 'DevOps'];
  const [activeFilter, setActiveFilter] = useState('All');
  const deferredFilter = useDeferredValue(activeFilter);

  const filterTransition = {
    type: 'spring',
    stiffness: 130,
    damping: 18,
    mass: 0.85,
  };

  const filteredSkills =
    deferredFilter === 'All'
      ? skillsData
      : skillsData.filter((skill) => skill.category === deferredFilter);

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader 
          title="Technical Arsenal" 
          subtitle="The tools and technologies I use to build scalable, high-performance web applications."
          badge="Skills"
        />

        <LayoutGroup>
          <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;

              return (
                <motion.button
                  layout
                  key={filter}
                  type="button"
                  onClick={() => startTransition(() => setActiveFilter(filter))}
                  whileTap={{ scale: 0.98 }}
                  transition={filterTransition}
                  className={`relative isolate overflow-hidden rounded-full border px-5 py-2.5 text-sm font-medium transition-[color,border-color,box-shadow] duration-300 ${
                    isActive
                      ? 'border-indigo-600 text-white shadow-[0_0_20px_rgba(79,70,229,0.18)] dark:border-cyan-400 dark:text-slate-950 dark:shadow-[0_0_20px_rgba(34,211,238,0.2)]'
                      : 'border-black/10 bg-transparent text-slate-700 hover:border-indigo-600/70 hover:text-indigo-600 dark:border-white/10 dark:text-white dark:hover:border-cyan-400/70 dark:hover:text-cyan-300'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeFilterBg"
                      className="absolute inset-0 -z-10 rounded-full bg-indigo-600 dark:bg-cyan-400"
                      transition={filterTransition}
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </motion.button>
              );
            })}
          </div>

          <motion.div
            layout
            transition={filterTransition}
            className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4"
          >
            <AnimatePresence initial={false} mode="popLayout">
              {filteredSkills.map((skill) => (
                <SkillBadge key={skill.name} skill={skill} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>
    </section>
  );
}
