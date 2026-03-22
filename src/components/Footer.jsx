import React from 'react';
import { Github, Heart, Linkedin, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-6 border-t border-black/10 dark:border-white/10 bg-slate-50/80 dark:bg-[#0a0a0f]/80 backdrop-blur-md relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-slate-600 dark:text-gray-400 text-sm flex items-center gap-1.5">
          © {currentYear} All rights reserved. Built with <Heart size={14} className="text-indigo-600 fill-indigo-600 dark:text-cyan-500 dark:fill-cyan-500" /> & React+framer-motion.
        </p>

        <div className="flex gap-4">
          <a href="https://github.com/SaurabhSingh82" target="_blank" rel="noopener noreferrer" className="text-slate-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors p-2 rounded-lg hover:bg-black/[0.03] dark:hover:bg-white/5">
            <Github size={18} />
          </a>
          <a href="https://www.linkedin.com/in/saurabh-singh-75b923251/" className="text-slate-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors p-2 rounded-lg hover:bg-black/[0.03] dark:hover:bg-white/5">
            <Linkedin size={18} />
          </a>
          <a href="https://x.com/SAURABHSIN32641" className="text-slate-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-cyan-400 transition-colors p-2 rounded-lg hover:bg-black/[0.03] dark:hover:bg-white/5">
            <Twitter size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
