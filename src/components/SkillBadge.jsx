import React from 'react';
import { motion } from 'motion/react';

export function SkillBadge({ skill }) {
  const cardTransition = {
    layout: {
      type: 'spring',
      stiffness: 130,
      damping: 18,
      mass: 0.85,
    },
    opacity: {
      duration: 0.18,
      ease: 'easeOut',
    },
    scale: {
      duration: 0.22,
      ease: 'easeOut',
    },
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={cardTransition}
      whileHover={{ y: -4, scale: 1.02 }}
      className="group flex min-h-[180px] cursor-default flex-col items-center justify-center rounded-2xl border border-black/10 bg-white/40 dark:border-white/10 dark:bg-white/5 p-6 text-center backdrop-blur-sm transition-all hover:border-indigo-500/30 hover:shadow-[0_0_15px_rgba(79,70,229,0.12)] dark:hover:border-cyan-500/30 dark:hover:shadow-[0_0_15px_rgba(6,182,212,0.1)]"
    >
      <img
        src={skill.iconUrl}
        alt={`${skill.name} logo`}
        className="h-14 w-14 object-contain"
        loading="lazy"
        onError={(event) => {
          if (skill.fallbackIconUrl && event.currentTarget.src !== skill.fallbackIconUrl) {
            event.currentTarget.src = skill.fallbackIconUrl;
          }
        }}
      />

      <h3 className="mt-4 text-lg font-medium text-slate-900 dark:text-white">{skill.name}</h3>
      <p className="mt-1 text-xs uppercase tracking-[0.24em] text-slate-500 dark:text-gray-500">{skill.category}</p>
    </motion.div>
  );
}
